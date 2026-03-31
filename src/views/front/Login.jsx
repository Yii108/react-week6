import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE;

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(`${API_BASE}/admin/signin`, data);
      const { token, expired } = response.data;
      document.cookie = `hexToken=${token};expires=${new Date(expired)};`;
      navigate("/admin/product");
    } catch (error) {
      console.log(error.response?.data?.message || "登入失敗");
    }
  };

  return (
    <div className="container login">
      <div className="row justify-content-center">
        <h1 className="h3 mb-3 font-weight-normal">請先登入</h1>
        <div className="col-8">
          <form id="form" className="form-signin" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className={`form-control ${errors.username ? "is-invalid" : ""}`}
                id="username"
                placeholder="name@example.com"
                autoFocus
                {...register("username", {
                  required: "請輸入 Email",
                  pattern: { value: /^\S+@\S+$/i, message: "Email 格式不正確" },
                })}
              />
              <label htmlFor="username">Email address</label>
              {errors.username && (
                <p className="invalid-feedback">{errors.username.message}</p>
              )}
            </div>

            <div className="form-floating">
              <input
                type="password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                id="password"
                placeholder="Password"
                {...register("password", { required: "請輸入密碼" })}
              />
              <label htmlFor="password">Password</label>
              {errors.password && (
                <p className="invalid-feedback">{errors.password.message}</p>
              )}
            </div>

            <button className="btn btn-lg btn-primary w-100 mt-3" type="submit">
              登入
            </button>
          </form>
        </div>
      </div>
      <p className="mt-5 mb-3 text-muted">&copy; 2025~∞ - 六角學院</p>
    </div>
  );
};

export default Login;
