import react, { useEffect, useState } from "react";
import useFetch from "../../hooks/useFetch.jsx";
import useForm from "../../hooks/useForm.jsx";
import { login } from "../../services/authService.js";
import { useNavigate } from "react-router";
import LOCALSTORAGE_KEYS from "../../constants/localstorage.js";

const FORM_FIELDS = {
  EMAIL: "email",
  PASSWORD: "password",
};
const initial_form_state = {
  [FORM_FIELDS.EMAIL]: "",
  [FORM_FIELDS.PASSWORD]: "",
};

const LoginScreen = () => {
  const navigate = useNavigate();
  const { sendRequest, loading, response, error } = useFetch();
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (response && response.data) {
      const auth_token = response.data.authorization_token;
      localStorage.setItem(LOCALSTORAGE_KEYS.AUTH_TOKEN, auth_token);
      setToken(auth_token);
      console.log("Token guardado:", auth_token);
      navigate("/home");
    }
  }, [response]);

  const onLogin = (form_state) => {
    sendRequest(() =>
      login(form_state[FORM_FIELDS.EMAIL], form_state[FORM_FIELDS.PASSWORD])
    );
  };

  const { handleSubmit, handleInputChange } = useForm({
    initial_form_state,
    onSubmit: onLogin,
  });

  return (
    <div>
      <h2>LoginScreen</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor={FORM_FIELDS.EMAIL}>Email:</label>
          <input
            name={FORM_FIELDS.EMAIL}
            id={FORM_FIELDS.EMAIL}
            type="email"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor={FORM_FIELDS.PASSWORD}>Contraseña</label>
          <input
            name={FORM_FIELDS.PASSWORD}
            id={FORM_FIELDS.PASSWORD}
            type="password"
            onChange={handleInputChange}
          />
        </div>
        {!response ? (
          <button type="submit" disabled={loading}>
            Ingresa
          </button>
        ) : (
          <>
            <button type="submit" disabled={true}>
              Ingresado correctamente
            </button>
            <span style={{ color: "green" }}>{response.message}</span>
          </>
        )}
        {error && <span style={{ color: "red" }}>{error.message}</span>}
      </form>
    </div>
  );
};

export default LoginScreen;
