import PropTypes from "prop-types";

function ProductModal({
  modalType,
  templateData,
  onInputChange,
  onImageChange,
  onAddImage,
  onRemoveImage,
  onFileChange,
  onClose,
  onSubmit,
}) {
  return (
    <div
      id="productModal"
      className="modal fade"
      tabIndex="-1"
      aria-labelledby="productModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content border-0">
          <div className="modal-header bg-dark text-white">
            <h5 id="productModalLabel" className="modal-title">
              <span>{modalType === "create" ? "新增產品" : "編輯產品"}</span>
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <div className="row">
              <div className="col-sm-4">
                <div className="mb-2">
                  <div className="mb-3">
                    <label htmlFor="imageUrl" className="form-label">
                      輸入圖片網址
                    </label>
                    <input
                      type="text"
                      id="imageUrl"
                      name="imageUrl"
                      className="form-control"
                      placeholder="請輸入圖片連結"
                      value={templateData.imageUrl}
                      onChange={onInputChange}
                    />
                  </div>
                  <label htmlFor="fileInput" className="form-label">
                    圖片上傳
                  </label>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    className="form-control"
                    id="fileInput"
                    name="file-to-upload"
                    onChange={onFileChange}
                  />
                  <p className="my-2">or</p>
                  <img
                    className="img-fluid"
                    src={templateData.imageUrl || null}
                    alt="主圖"
                  />
                </div>
                <div>
                  {templateData.imagesUrl.map((url, index) => (
                    <div key={index}>
                      <label className="form-label">輸入圖片網址</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder={`圖片網址 ${index + 1}`}
                        value={url}
                        onChange={(e) => onImageChange(index, e.target.value)}
                      />
                      <img
                        className="img-fluid"
                        src={url || null}
                        alt={`副圖 ${index + 1}`}
                      />
                    </div>
                  ))}
                  <button
                    className="btn btn-outline-primary btn-sm d-block w-100 mt-2"
                    onClick={onAddImage}
                  >
                    新增圖片
                  </button>
                </div>
                <div>
                  <button
                    className="btn btn-outline-danger btn-sm d-block w-100 mt-1"
                    onClick={onRemoveImage}
                  >
                    刪除圖片
                  </button>
                </div>
              </div>
              <div className="col-sm-8">
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">標題</label>
                  <input
                    name="title"
                    id="title"
                    type="text"
                    className="form-control"
                    placeholder="請輸入標題"
                    value={templateData.title}
                    onChange={onInputChange}
                  />
                </div>
                <div className="row">
                  <div className="mb-3 col-md-6">
                    <label htmlFor="category" className="form-label">分類</label>
                    <input
                      name="category"
                      id="category"
                      type="text"
                      className="form-control"
                      placeholder="請輸入分類"
                      value={templateData.category}
                      onChange={onInputChange}
                    />
                  </div>
                  <div className="mb-3 col-md-6">
                    <label htmlFor="unit" className="form-label">單位</label>
                    <input
                      name="unit"
                      id="unit"
                      type="text"
                      className="form-control"
                      placeholder="請輸入單位"
                      value={templateData.unit}
                      onChange={onInputChange}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-check-label" htmlFor="size">
                    尺寸
                  </label>
                  <select
                    id="size"
                    name="size"
                    className="form-select"
                    aria-label="Default select example"
                    value={templateData.size}
                    onChange={onInputChange}
                  >
                    <option value="">請選擇</option>
                    <option value="lg">大</option>
                    <option value="md">中</option>
                    <option value="sm">小</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="rating" className="form-label">商品評價星級</label>
                  <select
                    id="rating"
                    name="rating"
                    className="form-select"
                    value={templateData.rating}
                    onChange={onInputChange}
                  >
                    <option value="">請選擇</option>
                    <option value="5">⭐⭐⭐⭐⭐（5星）</option>
                    <option value="4">⭐⭐⭐⭐（4星）</option>
                    <option value="3">⭐⭐⭐（3星）</option>
                    <option value="2">⭐⭐（2星）</option>
                    <option value="1">⭐（1星）</option>
                  </select>
                </div>
                <div className="row">
                  <div className="mb-3 col-md-6">
                    <label htmlFor="origin_price" className="form-label">原價</label>
                    <input
                      name="origin_price"
                      id="origin_price"
                      type="number"
                      min="0"
                      className="form-control"
                      placeholder="請輸入原價"
                      value={templateData.origin_price}
                      onChange={onInputChange}
                    />
                  </div>
                  <div className="mb-3 col-md-6">
                    <label htmlFor="price" className="form-label">售價</label>
                    <input
                      name="price"
                      id="price"
                      type="number"
                      min="0"
                      className="form-control"
                      placeholder="請輸入售價"
                      value={templateData.price}
                      onChange={onInputChange}
                    />
                  </div>
                </div>
                <hr />
                <div className="mb-3">
                  <label htmlFor="description" className="form-label">產品描述</label>
                  <textarea
                    name="description"
                    id="description"
                    className="form-control"
                    placeholder="請輸入產品描述"
                    value={templateData.description}
                    onChange={onInputChange}
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label htmlFor="content" className="form-label">說明內容</label>
                  <textarea
                    name="content"
                    id="content"
                    className="form-control"
                    placeholder="請輸入說明內容"
                    value={templateData.content}
                    onChange={onInputChange}
                  ></textarea>
                </div>
                <div className="mb-3">
                  <div className="form-check">
                    <input
                      name="is_enabled"
                      id="is_enabled"
                      className="form-check-input"
                      type="checkbox"
                      checked={templateData.is_enabled}
                      onChange={onInputChange}
                    />
                    <label className="form-check-label" htmlFor="is_enabled">
                      是否啟用
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-outline-secondary"
              data-bs-dismiss="modal"
              onClick={onClose}
            >
              取消
            </button>
            <button type="button" className="btn btn-primary" onClick={onSubmit}>確認</button>
          </div>
        </div>
      </div>
    </div>
  );
}

ProductModal.propTypes = {
  modalType: PropTypes.string.isRequired,
  templateData: PropTypes.object.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onImageChange: PropTypes.func.isRequired,
  onAddImage: PropTypes.func.isRequired,
  onRemoveImage: PropTypes.func.isRequired,
  onFileChange: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default ProductModal;
