import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import * as bootstrap from "bootstrap";
import ProductList from "../components/ProductList";
import ProductDetail from "../components/ProductDetail";
import Pagination from "../components/Pagination";
import ProductModal from "../components/ProductModal";
import { useAuthContext } from "../context/AuthContext";
import { useProductsContext } from "../context/ProductsContext";
import { apiClient, API_ENDPOINTS } from "../config/api";

const INITIAL_TEMPLATE_DATA = {
  id: "",
  title: "",
  category: "",
  origin_price: "",
  price: "",
  unit: "",
  size: "",
  rating: "",
  description: "",
  content: "",
  is_enabled: false,
  imageUrl: "",
  imagesUrl: [],
};

/**
 * 產品管理頁面
 */
const ProductsPage = () => {
  const navigate = useNavigate();
  const { checkLogin, logout } = useAuthContext();
  const { products, loading, pagination, fetchProducts } = useProductsContext();
  const [tempProduct, setTempProduct] = useState(null);
  const [modalType, setModalType] = useState(""); // "create" | "edit" | "delete"
  const [templateData, setTemplateData] = useState(INITIAL_TEMPLATE_DATA);
  const productModalRef = useRef(null);
  const deleteModalRef = useRef(null);

  /**
   * 頁面載入時取得產品列表、初始化 Modal
   */
  useEffect(() => {
    // 初始化時驗證 token，防止直接輸入 URL 進入後台
    checkLogin().then((isValid) => {
      if (!isValid) {
        navigate("/login", { replace: true });
        return;
      }
      fetchProducts();
    });

    productModalRef.current = new bootstrap.Modal("#productModal", { keyboard: false });
    document.querySelector("#productModal").addEventListener("hide.bs.modal", () => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    });

    deleteModalRef.current = new bootstrap.Modal("#deleteModal", { keyboard: false });
    document.querySelector("#deleteModal").addEventListener("hide.bs.modal", () => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openModal = (product, type) => {
    setTemplateData(type === "create" ? { ...INITIAL_TEMPLATE_DATA, imagesUrl: [""] } : { ...product, imagesUrl: product.imagesUrl ?? [] });
    setModalType(type);
    if (type === "delete") {
      deleteModalRef.current.show();
    } else {
      productModalRef.current.show();
    }
  };

  const closeModal = () => {
    productModalRef.current.hide();
  };

  const closeDeleteModal = () => {
    deleteModalRef.current.hide();
  };

  const handleModalInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTemplateData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (index, value) => {
    setTemplateData((prevData) => {
      const newImages = [...prevData.imagesUrl];
      newImages[index] = value;

      // 填寫最後一個空輸入框時，自動新增空白輸入框
      if (value !== "" && index === newImages.length - 1 && newImages.length < 5) {
        newImages.push("");
      }

      // 清空輸入框時，移除最後的空白輸入框
      if (value === "" && newImages.length > 1 && newImages[newImages.length - 1] === "") {
        newImages.pop();
      }

      return { ...prevData, imagesUrl: newImages };
    });
  };

  const handleAddImage = () => {
    setTemplateData((prevData) => ({
      ...prevData,
      imagesUrl: [...prevData.imagesUrl, ""],
    }));
  };

  const handleSubmit = async () => {
    if (modalType !== "delete") {
      const requiredFields = [
        { key: "title", label: "標題" },
        { key: "category", label: "分類" },
        { key: "unit", label: "單位" },
        { key: "origin_price", label: "原價" },
        { key: "price", label: "售價" },
      ];
      const missing = requiredFields.filter((f) => !templateData[f.key]).map((f) => f.label);
      if (missing.length > 0) {
        alert(`以下欄位為必填：${missing.join("、")}`);
        return;
      }
    }

    const payload = {
      ...templateData,
      origin_price: Number(templateData.origin_price),
      price: Number(templateData.price),
      imagesUrl: templateData.imagesUrl.filter((url) => url !== ""),
    };
    try {
      if (modalType === "edit") {
        await apiClient.put(API_ENDPOINTS.PRODUCT(payload.id), { data: payload });
      } else if (modalType === "create") {
        await apiClient.post(API_ENDPOINTS.CREATE_PRODUCT, { data: payload });
      } else if (modalType === "delete") {
        await apiClient.delete(API_ENDPOINTS.PRODUCT(payload.id));
        closeDeleteModal();
        fetchProducts();
        return;
      }
      closeModal();
      fetchProducts();
    } catch (err) {
      // token 失效時導回登入頁
      if (err.response?.status === 401) {
        const isValid = await checkLogin();
        if (!isValid) {
          navigate("/login", { replace: true });
          return;
        }
      }
      alert("操作失敗：" + (err.response?.data?.message || err.message));
    }
  };

  const handleUploadImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("file-to-upload", file);

      const res = await apiClient.post(API_ENDPOINTS.UPLOAD_IMAGE, formData);
      const uploadedImageUrl = res.data.imageUrl;

      setTemplateData((prev) => ({ ...prev, imageUrl: uploadedImageUrl }));
    } catch {
      // 靜默處理
    }
  };

  const handleRemoveImage = () => {
    setTemplateData((prevData) => {
      const newImages = [...prevData.imagesUrl];
      newImages.pop();
      return { ...prevData, imagesUrl: newImages };
    });
  };

  /**
   * 處理驗證登入狀態
   */
  const handleCheckLogin = async () => {
    const isValid = await checkLogin();
    if (isValid) {
      alert("Token 驗證成功！您仍處於登入狀態");
    } else {
      alert("Token 驗證失敗，請重新登入");
    }
  };

  /**
   * 處理登出
   */
  const handleLogout = () => {
    if (window.confirm("確定要登出嗎？")) {
      logout();
      navigate("/login", { replace: true });
    }
  };

  return (
    <>
    <div className="container">
      {/* 頁面標題與操作列 */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h3 mb-0">產品管理系統</h1>
            <div className="btn-group">
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={handleCheckLogin}
              >
                驗證登入狀態
              </button>
              <button
                className="btn btn-outline-danger"
                type="button"
                onClick={handleLogout}
              >
                登出
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 新增產品按鈕 */}
      <div className="text-end mt-4">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => openModal({}, "create")}
        >
          建立新的產品
        </button>
      </div>

      {/* 產品列表與細節 */}
      <div className="row">
        {/* 左側：產品列表 */}
        <div className="col-md-6">
          <ProductList
            products={products}
            loading={loading}
            onViewDetail={setTempProduct}
            openModal={openModal}
          />
          <Pagination pagination={pagination} changePage={fetchProducts} />
        </div>

        {/* 右側：產品細節 */}
        <div className="col-md-6">
          <ProductDetail key={tempProduct?.id} product={tempProduct} />
        </div>
      </div>
    </div>

    {/* 產品 Modal */}
    <ProductModal
      modalType={modalType}
      templateData={templateData}
      onInputChange={handleModalInputChange}
      onImageChange={handleImageChange}
      onAddImage={handleAddImage}
      onRemoveImage={handleRemoveImage}
      onFileChange={handleUploadImage}
      onClose={closeModal}
      onSubmit={handleSubmit}
    />
    {/* 刪除確認 Modal */}
    <div
      id="deleteModal"
      className="modal fade"
      tabIndex="-1"
      aria-labelledby="deleteModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content border-0">
          <div className="modal-header bg-danger text-white">
            <h5 id="deleteModalLabel" className="modal-title">刪除產品</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            確定要刪除 <strong>{templateData.title}</strong> 嗎？此操作無法復原。
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={closeDeleteModal}
            >
              取消
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleSubmit}
            >
              確認刪除
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default ProductsPage;
