import {
  Form,
  Input,
  Button,
  Checkbox,
  Select,
  Modal,
  Message,
  Typography,
  Space,
  Upload,
} from "@arco-design/web-react";
import React from "react";
import UploadElectron from "./UploadElectron";
// import { useState } from "react";
const FormItem = Form.Item;
const TextArea = Input.TextArea;

const FromDir = () => {
  const [visible, setVisible] = React.useState(false);
  const [originDir, setOriginDir] = React.useState(["C3.0"]);
  const [targetDir, setTargetDir] = React.useState(["C4.0"]);
  const [form] = Form.useForm();

  async function onConfrim() {
    // throw new Error("Function not implemented.");
    try {
      await form.validate();
    } catch (error) {
      return;
    }
    // console.log(666);

    const { source, target } = form.getFieldsValue();
    window?.electron?.funcMap(`form source=${source} target=${target}`);
    // console.log(values, "values");
  }

  async function onMapConfrim() {
    const { source, target } = form.getFieldsValue();
    window?.electron?.funcMap(`feelings`);
    // console.log(values, "values");
  }

  return (
    <Form style={{ width: 600 }} autoComplete="off" form={form}>
      <FormItem
        label="source"
        field="source"
        rules={[{ required: true }]}
        extra="允许填写自定义名字"
      >
        <Select
          allowClear
          options={originDir}
          placeholder="origin"
          allowCreate
        ></Select>
      </FormItem>

      <FormItem
        label="target"
        field="target"
        rules={[{ required: true }]}
        extra="允许填写自定义名字"
      >
        <Select
          allowClear
          options={targetDir}
          placeholder="target"
          allowCreate
        ></Select>
      </FormItem>

      <FormItem wrapperCol={{ offset: 5 }} field="button">
        <Space>
          <Button onClick={onConfrim} type="primary">
            应用层升级
          </Button>
          <Button onClick={onMapConfrim} type="primary">
            系统git映射应用层
          </Button>
          {/* <UploadElectron /> */}
        </Space>
      </FormItem>
    </Form>
  );
};

export default FromDir;
