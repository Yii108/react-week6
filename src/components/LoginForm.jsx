import { useForm } from "react-hook-form";
import PropTypes from "prop-types";

const LoginForm = ({ onSubmit, loading, error, onClearError }) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  return (
    <div className="container login">
      <div className="row justify-content-center">
        <h1 className="h3 mb-3 font-weight-normal">請先登入</h1>
        <div className="col-8">
          <form id="form" className="form-signin" onSubmit={handleSubmit(onSubmit)}>
            {/* 錯誤訊息顯示 */}
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            {/* Email 輸入欄位 */}
            <div className="form-floating mb-3">
              <input
                type="email"
                className={`form-control ${errors.username ? "is-invalid" : ""}`}
                id="username"
                placeholder="name@example.com"
                autoFocus
                disabled={loading}
                {...register("username", {
                  required: "請輸入 Email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email 格式不正確",
                  },
                  onChange: () => { if (error && onClearError) onClearError(); },
                })}
              />
              <label htmlFor="username">Email address</label>
              {errors.username && (
                <p className="invalid-feedback">{errors.username.message}</p>
              )}
            </div>

            {/* 密碼輸入欄位 */}
            <div className="form-floating">
              <input
                type="password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                id="password"
                placeholder="Password"
                disabled={loading}
                {...register("password", {
                  required: "請輸入密碼",
                  onChange: () => { if (error && onClearError) onClearError(); },
                })}
              />
              <label htmlFor="password">Password</label>
              {errors.password && (
                <p className="invalid-feedback">{errors.password.message}</p>
              )}
            </div>

            {/* 登入按鈕 */}
            <button
              className="btn btn-lg btn-primary w-100 mt-3"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  登入中...
                </>
              ) : (
                "登入"
              )}
            </button>
          </form>
        </div>
      </div>
      {/* 頁尾版權資訊 */}
      <p className="mt-5 mb-3 text-muted">&copy; 2025~∞ - 六角學院</p>
    </div>
  );
};

LoginForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
  onClearError: PropTypes.func,
};

export default LoginForm;
