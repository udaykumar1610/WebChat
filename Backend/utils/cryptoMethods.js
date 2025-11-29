const crypto = require("crypto");
const dotenv = require("dotenv");
dotenv.config();

// const secretkey = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);
const algorithm = process.env.ALGORITHM;
const secretKey = Buffer.from(process.env.SECRET_KEY, "utf8");

const encrypt = (obj) => {
  const jsonStr = JSON.stringify(obj);

  // fresh IV every time
  //const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv(algorithm, secretKey, iv);
  let encrypted = cipher.update(jsonStr, "utf8", "hex");
  encrypted += cipher.final("hex");

  return { iv: iv.toString("hex"), data: encrypted };
};

const decrypt = (encryptedData) => {
  const decipher = crypto.createDecipheriv(
    algorithm,
    secretkey,
    Buffer.from(encryptedData.iv, "hex")
  );
  let decrypted = decipher.update(encryptedData.data, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return JSON.parse(decrypted);
};

module.exports = { encrypt, decrypt };
