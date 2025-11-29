const sequelize = require("../config/db");
const { DataTypes } = require("sequelize");

const User = sequelize.define(
  "user",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    number: {
      type: DataTypes.BIGINT,
      allowNull: false,
      unique: true,
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("user", "admin"), // only these two values allowed
      allowNull: false,
      defaultValue: "user",
    },
    status:{
      type:DataTypes.ENUM('online','offline','busy'),
      defaultValue:'offline'
    },
    profile_image:{
      type:DataTypes.STRING(255),
      allowNull:true
    },
    bio:{
      type:DataTypes.TEXT
    },
    lastSeen:{
      type:DataTypes.DATE,
      allowNull:true
    }
  },
  {
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = User;

