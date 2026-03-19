import { consoleInfo } from "../utils/Helper";
import axios from "axios";
import {
  PREF_TOKEN,
  getPreferences,
  setPreferences,
} from "../utils/PreferencesManager";
import { navigate } from "../navigations/NavigationService";
import { Alert } from "react-native";
import { useDispatch } from "react-redux";
import { decryptBody, encryptBody } from "../helpers/AncryptDecrpt";



// Add a request interceptor
axios.interceptors.request.use(
  function (config) {
    const { headers, url, method, data } = config || {};
    if (String(config.headers["Content-Type"]).toLocaleLowerCase() === "application/json") {

    }
    return config;
  },
  async function (error) {
    const dispatch = useDispatch;
    if (error.response.status === 403) {
      navigate("Login");
      dispatch();
      await setPreferences(PREF_TOKEN, "");
    }
    return Promise.reject(error);
  }
);

// Add a response interceptor
axios.interceptors.response.use(
  function (response) {
    const { headers, data, status } = response;
    if (status === 200) {
    }
    return response;
  },
  async function (error) {
    if (error.response.status === 403) {
      //@ts-ignore
      // const dispatch = useDispatch();
      Alert.alert("", "Session Expired", [
        { text: "OK", onPress: () => navigate("Login") },
      ]);

      await setPreferences(PREF_TOKEN, "");
      // await LogOutPref();
      // const { setIsAuthenticated } = await useContext<any>(AuthContext);
      // setIsAuthenticated(false);
    }
    return Promise.reject(error);
  }
);

export const PostApi = async (url: string, data: any, config: any = {}) => {
  const getEncryptBody = encryptBody(data);

  const finalConfig = {
    method: "POST",
    url: url,
    data: getEncryptBody,
    headers: {
      "Content-Type": "application/json",
      ...config?.headers,
    },
    params: config?.params,
    timeout: 30000,
  };

  try {
    const response = await axios(finalConfig);
    return response.data;
  } catch (e: any) {
    throw e;
  }
};

export const DeleteApi = async(url: string, data: any, config: any) => {
  const token = await getPreferences(PREF_TOKEN);
  return new Promise((resolve, reject) => {
    axios
      .get(
        url,
        config || {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          // data,
        }
      )
      .then((response) => {
        console.log("response intercepter", response);
        resolve(response?.data);
      })
      .catch((e) => {
        consoleInfo(
          "Error in Delete API",
          e?.request?.responseURL || e?.request?._url,
          e?.response?.data?.stack || e?.message
        );
        reject(e);
      });
  });
};

export const PatchApi = (url: string, data: any) => {
  return new Promise((resolve, reject) => {
    axios
      .patch(url, data, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        resolve(response?.data);
      })
      .catch((e) => {
        consoleInfo(
          "Error in PatchApi",
          e?.request?.responseURL || e?.request?._url,
          e?.response?.data?.stack || e?.message
        );
        reject(e);
      });
  });
};

export const GetApi = (url: string, config: any) => {
  // if(paramsData){
  // let getEncryptBody = encryptBody(paramsData);
  // url += '?q=' + getEncryptBody
  // console.log('getEncryptBody--->>', getEncryptBody)
  // }
  return new Promise((resolve, reject) => {
    axios
      .get(
        url,
        config || {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        resolve(response?.data);
      })
      .catch((e) => {
        consoleInfo(
          "Error in GetApi",
          JSON.stringify(e),
          e?.request?.responseURL || e?.request?._url,
          e?.response?.data?.stack || e?.message
        );
        reject(e);
      });
  });
};

export const formPatchApi = async (url: string, config: any) => {
  const token = await getPreferences(PREF_TOKEN);
  return new Promise((resolve, reject) => {
    axios
      .patch(
        url,
        config
        //  || {
        //   headers: {
        //     'Content-Type': 'multipart/form-data',
        //     Authorization: `Bearer ${token}`,
        //   },
        // },
      )
      .then((response) => {
        resolve(response?.data);
      })
      .catch((e) => {
        consoleInfo(
          "Error in PatchApi",
          e?.request?.responseURL || e?.request?._url,
          e?.response?.data?.stack || e?.message
        );
        reject(e);
      });
  });
};
