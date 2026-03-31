import { useState, useEffect } from "react";
import { API_ENDPOINTS, apiClient } from "../config/api";

/**
 * 自定義認證 Hook
 * 處理使用者登入、登出及認證狀態管理
 */
export const useAuth = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 頁面載入時自動驗證 token
  useEffect(() => {
    const verify = async () => {
      const result = await checkLogin();
      setIsAuth(result);
      setIsChecking(false);
    };
    verify();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * 登入函式
   */
  const login = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.post(API_ENDPOINTS.LOGIN, formData);
      const { token, expired } = response.data;

      // 儲存 token 到 cookie
      document.cookie = `hexToken=${token};expires=${new Date(expired)};`;

      setIsAuth(true);
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || "登入失敗，請稍後再試";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  /**
   * 檢查登入狀態
   */
  const checkLogin = async () => {
    try {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("hexToken="))
        ?.split("=")[1];

      if (!token) {
        return false;
      }

      await apiClient.post(API_ENDPOINTS.CHECK_AUTH);
      return true;
    } catch {
      return false;
    }
  };

  /**
   * 登出函式
   */
  const logout = async () => {
    try {
      await apiClient.post(API_ENDPOINTS.LOGOUT);
    } catch {
      // 忽略登出 API 錯誤，仍清除本地 token
    } finally {
      document.cookie = "hexToken=;expires=Thu, 01 Jan 1970 00:00:00 GMT;";
      setIsAuth(false);
    }
  };

  /**
   * 清除錯誤訊息
   */
  const clearError = () => {
    setError(null);
  };

  return {
    isAuth,
    isChecking,
    loading,
    error,
    login,
    checkLogin,
    logout,
    clearError,
  };
};
