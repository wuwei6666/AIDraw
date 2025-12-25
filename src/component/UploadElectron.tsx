import { Form, Input, Message } from "@arco-design/web-react";
import React from "react";
import "./UploadElectron.css";
// import "@arco-design/web-react/es/_util/react-19-adapter.js";

// import { useState } from "react";
const FormItem = Form.Item;
const TextArea = Input.TextArea;

const UploadElectron = ({ func, validateArr }) => {
  function uploadFile(e) {
    // alert(window.navigator.userAgent.indexOf("Electron"));
    let file = e.target.files[0];

    const fileStr =
      window.navigator.userAgent.indexOf("Electron") !== -1
        ? file.path
        : e.target.value;
    // if (validateArr.every((item) => fileStr.indexOf(item) === -1)) {
    //   Message.error(`必须选择这些文件类型：${validateArr.join(",")}`);
    //   return;
    // }
    func(fileStr);
    // alert(
    //   window.navigator.userAgent.indexOf("Electron") !== -1
    //     ? file.path
    //     : e.target.value
    // );
  }

  return (
    <span className="btn btn-success fileinput-button">
      <span>上传文件</span>
      <input type="file" onChange={uploadFile} accept={validateArr.join(",")} />
    </span>
  );
};

export default UploadElectron;
