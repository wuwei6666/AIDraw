import {
  Form,
  Input,
  Button,
  Grid,
  Space,
  Cascader,
  Modal,
  Typography,
  Table,
  InputNumber,
  Select,
  Alert,
} from "@arco-design/web-react";
import {
  IconArrowRise,
  IconArrowFall,
  IconDelete,
} from "@arco-design/web-react/icon";
import React from "react";
import UploadElectron from "./UploadElectron";
import { debounce } from "../util";
// import { useState } from "react";
const FormItem = Form.Item;
const TextArea = Input.TextArea;

function AutoMBD() {
  const [form] = Form.useForm();
  const [excelPath, setExcelPath] = React.useState("");
  const [sheetOption, setSheetOption] = React.useState([]);

  const [slxPath, setSlxPath] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [visible, setVisible] = React.useState(false);
  // <Table columns={columnsData} data={tableData} />
  const [columVisible, setColumVisible] = React.useState(false);
  const [cascaderOptions, setCascaderOptions] = React.useState([]);
  const [columnsData, setColumnsData] = React.useState([]);
  const [tableData, setTableData] = React.useState([]);

  React.useEffect(() => {
    const fun = async () => {
      let res = await window?.electron?.emptiness({
        funcPath: `autoSlx.js`,
        funcName: "getAllSheets",
        funcArgs: excelPath,
      });
      // alert(JSON.stringify(res));
      setSheetOption(res);
      if (res.length) {
        form.setFieldValue("sheet", res[0]);
      }
    };
    fun();
  }, [excelPath]);

  const generateMBD = async () => {
    let res = "";
    try {
      await form.validate();
      res = await window?.electron?.emptiness({
        funcPath: `autoSlx.js`,
        funcName: "autoSlx",
        funcArgs: { ...form.getFieldsValue(), excelPath, slxPath },
      });
      // const [columVisible, setColumVisible] = React.useState(false);
      // const [cascaderOptions, setCascaderOptions] = React.useState([]);
      // const [columnsData, setColumnsData] = React.useState([]);
      // const [tableData, setTableData] = React.useState([]);
    } catch (error) {
      alert(JSON.stringify(error));
    }

    // console.log(res);

    // alert(res);
    // alert(JSON.stringify(form.getFieldsValue()));
  };

  const generatAiFunc = () => {
    const { ruleGroup } = form.getFieldsValue();
    let res = `使用nodejs写一个函数，只要给我函数生成结果，不需要其他东西如使用示例，需要保证如下逻辑
函数名字叫funcMap，参数名字叫arr
函数输入为一个二维数组，返回值也为一个二维数组，返回数组长度和输入参数数组保持一致，返回数组每个子数组长度为${ruleGroup.length}.
`;
    (ruleGroup || []).forEach(({ rule }, index) => {
      res += `子数组第${index + 1}个值与输入数组关系是：${rule.trim()}\n`;
    });
    res += `输入参数数组里面所有元素都是字符串，生成的函数逻辑或许需要考虑数据类型转换。
返回给我展示的函数，帮我格式化好，方便我直接复制。`;
    setMessage(res);
    setVisible(true);
    // alert(res);
  };

  const validateFunc = async () => {
    try {
      await form.validate();
      // console.log(JSON.stringify(form.getFieldsValue()));
      let res = await window?.electron?.emptiness({
        funcPath: `autoSlx.js`,
        funcName: "validateFunc",
        funcArgs: { ...form.getFieldsValue(), excelPath, slxPath },
      });
      // console.log(res?.setColumnsData, "res?.setColumnsData");

      // console.log(res?.tableData, "res?.tableData");

      // alert(JSON.stringify(res?.columnsData));
      // alert(JSON.stringify(res?.tableData));
      setColumVisible(true);
      setColumnsData(res?.columnsData || []);
      setTableData(res?.tableData || []);
    } catch (error) {
      alert(JSON.stringify(error));
    }
  };

  const parseSlx = async () => {
    try {
      let res = await window?.electron?.emptiness({
        funcPath: `autoParams.js`,
        funcName: "autoParams",
        funcArgs: slxPath,
      });
      // alert(`${res}, "res", ${typeof res},${JSON.stringify(res)}`);

      setCascaderOptions(res || []);
    } catch (error) {
      alert(JSON.stringify(error));
    }
  };

  return (
    <div>
      <Form form={form} style={{ width: 600 }}>
        <Alert
          content=" 务必使用英文路径   !!!!!!"
          style={{ marginBottom: 20 }}
        />

        <FormItem
          label="上传配置文件"
          extra={excelPath === "" ? "" : `已上传 : ${excelPath}`}
        >
          <UploadElectron func={setExcelPath} validateArr={[".xls", ".xlsx"]} />
        </FormItem>
        <Form.Item
          label="sheet"
          field="sheet"
          rules={[{ required: true }]}
          // initialValue={"Sheet1"}
        >
          {/* <Input placeholder="please enter excel sheet" /> */}
          <Select
            disabled={(sheetOption || []).length === 0}
            allowClear
            options={sheetOption}
            placeholder="please select excel sheet"
            allowCreate
          ></Select>
        </Form.Item>
        <FormItem
          label="上传模型"
          extra={slxPath === "" ? "" : `已上传 : ${slxPath}`}
        >
          <UploadElectron func={setSlxPath} validateArr={[".slx"]} />
        </FormItem>
        <Form.Item
          label="模型上下间隔"
          field="between"
          rules={[{ required: true }]}
          initialValue={200}
        >
          {/* <Input placeholder="please enter excel sheet" /> */}
          <InputNumber placeholder="Please enter" />
        </Form.Item>
        <FormItem label="解析模型">
          <Button type="primary" onClick={parseSlx} disabled={slxPath === ""}>
            解析模型
          </Button>
        </FormItem>
        <Form.Item label="参数设置规则">
          <Form.List field="ruleGroup">
            {(fields, { add, remove, move }) => {
              return (
                <div>
                  {fields.map((item, index) => {
                    return (
                      <>
                        <Space key={item.key}>
                          <FormItem
                            label="定位点"
                            field={item.field + "position"}
                            rules={[{ required: true }]}
                          >
                            <Cascader
                              style={{ width: 350 }}
                              showSearch
                              placeholder="please select"
                              allowClear
                              options={cascaderOptions}
                            />
                          </FormItem>
                          <Button
                            icon={<IconDelete />}
                            shape="circle"
                            status="danger"
                            style={{
                              marginBottom: 20,
                            }}
                            onClick={() => remove(index)}
                          ></Button>
                        </Space>
                        <FormItem
                          rules={[{ required: true }]}
                          label="规则"
                          field={item.field + "rule"}
                          extra="用第几列来表述输入如：第1列后拼接字符串error。"
                        >
                          <TextArea placeholder="输入校验规则" />
                        </FormItem>
                      </>
                    );
                  })}
                  <Space size={20}>
                    <Button
                      disabled={cascaderOptions.length === 0}
                      type="primary"
                      onClick={() => {
                        add();
                      }}
                    >
                      点击增加设置参数规则
                    </Button>
                  </Space>
                </div>
              );
            }}
          </Form.List>
        </Form.Item>
        <FormItem
          label="中文编码"
          initialValue={"gbk"}
          field="icon"
          rules={[{ required: true }]}
        >
          <Select
            options={["gbk", "utf8"]}
            placeholder="please enter icon"
          ></Select>
        </FormItem>
        <FormItem
          label="输入函数"
          field="selfFunc"
          rules={[{ required: true }]}
        >
          <TextArea style={{ height: 200 }} placeholder="请输入自定义函数" />
        </FormItem>
        <Form.Item style={{ marginTop: 20 }} label="submit">
          <Space size={20}>
            <Button type="primary" htmlType="submit" onClick={generatAiFunc}>
              生成AI提问生成函数
            </Button>
            <Button type="primary" htmlType="submit" onClick={validateFunc}>
              函数校验
            </Button>
            <Button type="primary" htmlType="submit" onClick={generateMBD}>
              批量生成模型
            </Button>
          </Space>
        </Form.Item>
      </Form>
      <Modal
        title="Modal Title"
        visible={visible}
        onOk={() => setVisible(false)}
        onCancel={() => setVisible(false)}
        autoFocus={false}
        focusLock={true}
      >
        <Typography.Paragraph copyable style={{ whiteSpace: "pre-line" }}>
          {message}
        </Typography.Paragraph>
      </Modal>
      <Modal
        title="Modal Title"
        visible={columVisible}
        onOk={() => setColumVisible(false)}
        onCancel={() => setColumVisible(false)}
        autoFocus={false}
        focusLock={true}
        style={{ width: 800 }}
      >
        <Table
          scroll={{
            x: 1200,
          }}
          columns={columnsData}
          data={tableData}
        />
      </Modal>
    </div>
  );
}

export default AutoMBD;
