import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class CryptoService {

  constructor() { }

  private secretKey='12345678901234567890123456789012';
  private algorithm='aes-256-cbc';

  encrypt(obj:any){

    const jsonstr=JSON.stringify(obj);
    const iv=CryptoJS.lib.WordArray.random(16);


    const encrypted=CryptoJS.AES.encrypt(jsonstr,CryptoJS.enc.Utf8.parse(this.secretKey),{
      iv:iv,
      mode:CryptoJS.mode.CBC,
      padding:CryptoJS.pad.Pkcs7
    })

    return {
      iv:iv.toString(CryptoJS.enc.Hex),
      data:encrypted.ciphertext.toString(CryptoJS.enc.Hex)
    };

  }

  // decrypt(encryptedData:any){

  //   const iv=CryptoJS.enc.Hex.parse(encryptedData.iv);
  //   const encryptedHex=CryptoJS.enc.Hex.parse(encryptedData.data);
  //   const encryptedBase64=CryptoJS.enc.Base64.stringify(encryptedHex);

  //   const decrypted=CryptoJS.AES.decrypt(encryptedBase64,CryptoJS.enc.Utf8.parse(this.secretKey),{
  //     iv:iv,
  //     mode:CryptoJS.mode.CBC,
  //     padding:CryptoJS.pad.Pkcs7
  //   });
  //   const decryptedstr=decrypted.toString(CryptoJS.enc.Utf8);
  //   return JSON.parse(decryptedstr);

  // }

  decrypt(encryptedData: any) {
  // Null/undefined or missing iv/data
  if (
    !encryptedData ||
    typeof encryptedData !== 'object' ||
    !encryptedData.iv ||
    !encryptedData.data
  ) {
    console.warn('🚨 Invalid or missing encrypted data:', encryptedData);
    return null; // Return null or handle gracefully
  }

  try {
    const iv = CryptoJS.enc.Hex.parse(encryptedData.iv);
    const encryptedHex = CryptoJS.enc.Hex.parse(encryptedData.data);
    const encryptedBase64 = CryptoJS.enc.Base64.stringify(encryptedHex);

    const decrypted = CryptoJS.AES.decrypt(
      encryptedBase64,
      CryptoJS.enc.Utf8.parse(this.secretKey),
      {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      }
    );

    const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8);

    return JSON.parse(decryptedStr);
  } catch (err) {
    console.error('❌ Decryption failed:', err);
    return null;
  }
}


}
