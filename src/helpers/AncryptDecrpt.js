import { encrypt_decryptKey } from '../services/apiConstant'
import CryptoJS from 'react-native-crypto-js';

// export const encryptBody = (data) => {
//   const dataString = JSON.stringify(data);
//   const secretKey = encrypt_decryptKey;
//   const iv = CryptoJS.lib.WordArray.random(16); 
//   const encrypted = CryptoJS.AES.encrypt(dataString, CryptoJS.enc.Utf8.parse(secretKey),{
//         iv: iv,
//         mode: CryptoJS.mode.CBC,
//         padding: CryptoJS.pad.Pkcs7
//       }
//   ).toString(encrypted.ciphertext.toString(CryptoJS.enc.Base64),iv.toString(CryptoJS.enc.Base64));
//   return encrypted;
// };

export const encryptBody =(jsonData)=>{
  const stringifiedData = JSON.stringify(jsonData);
  const secretKey = encrypt_decryptKey;
  const iv = CryptoJS.lib.WordArray.random(16);
  const encrypted = CryptoJS.AES.encrypt(stringifiedData, CryptoJS.enc.Utf8.parse(secretKey), {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  
  const encryptedData = encrypted.ciphertext.toString(CryptoJS.enc.Base64);
  const ivBase64 = iv.toString(CryptoJS.enc.Base64);
  return {data:encryptedData, iv:ivBase64}
}


export const decryptBody = (encryptedDataBase64, secretKey, ivBase64) => {
  const key = CryptoJS.enc.Utf8.parse(secretKey);  
  const iv = CryptoJS.enc.Base64.parse(ivBase64); 

  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: CryptoJS.enc.Base64.parse(encryptedDataBase64) },  // Decode Base64 to WordArray
    key,
    {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    }
  );
  const decryptedData = decrypted.toString(CryptoJS.enc.Utf8);
  return JSON.parse(decryptedData);
};





