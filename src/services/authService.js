import ENVIRONMENT from "../config/environment";
import { CONTENT_TYPE_VALUES, HEADERS, HTTP_METHODS } from "../constants/http";

// Para hacer registro
export async function register(name, email, password) {
  const usuario = {
    email,
    username: name,
    password,
  };
  // Queremos consumir nuestra API

  // Fetch ordena al navegador hacer una consulta http
  // Recibe dos parametros la url de consulta y un objeto de configuracion de consulta
  const response_http = await fetch(
    `${ENVIRONMENT.URL_API}/api/auth/register`,
    {
      // que metodo vamos a usar
      method: HTTP_METHODS.POST,
      // que formato va a tener el dato que enviamos en este caso va a ser un json
      headers: { [HEADERS.CONTENT_TYPE]: CONTENT_TYPE_VALUES.JSON },
      // el dato que enviamos
      body: JSON.stringify(usuario),
    }
  );
  const response_data = await response_http.json();
  if (!response_data.ok) {
    throw new Error(response_data.message);
  }
  console.log(response_data);
  return response_data;
}

// Para hacer login
export async function login(email, password) {
  const usuario = {
    email,
    password,
  };

  const response_http = await fetch(`${ENVIRONMENT.URL_API}/api/auth/login`, {
    method: HTTP_METHODS.POST,
    headers: { [HEADERS.CONTENT_TYPE]: CONTENT_TYPE_VALUES.JSON },
    body: JSON.stringify(usuario),
  });
  const response_data = await response_http.json();
  if (!response_data.ok) {
    throw new Error(response_data.message);
  }
  console.log(response_data);
  return response_data;
}
