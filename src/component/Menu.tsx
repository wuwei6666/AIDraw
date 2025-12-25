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
} from "@arco-design/web-react";
import React from "react";
// import { useState } from "react";
const FormItem = Form.Item;
const TextArea = Input.TextArea;

const ArcoMenu = () => {
  const [visible, setVisible] = React.useState(false);
  const [autoSarMappingFlag, setAutoSarMappingFlag] = React.useState(false);
  const [script, setScript] = React.useState("");
  const [hModelOptions, setHModelOptions] = React.useState([
    "BIC_Sample",
    "CanMessage",
    "CAN_Message",
    "CHG",
    "CrashM",
    "DebugCAN",
    "DiagSwc",
    "DSOC",
    "FaultHandle",
    "FCCAN",
    "HVIL_M",
    "Hvsu_CurrS",
    "Hvsu_VoltS",
    "Insulation",
    "NvmStoreM",
    "PowerFaultDetect",
    "RelayCtr",
    "RTCM",
    "SOP",
    "StateMachine",
    "ThermalRunAway",
  ]);
  const [form] = Form.useForm();

  const onConfrim = async (values) => {
    try {
      await form.validate();
    } catch (error) {
      return;
    }
    setVisible(true);
  };

  const onConfrimAutoSarMap = async (values) => {
    try {
      await form.validate();
    } catch (error) {
      return;
    }
    setAutoSarMappingFlag(true);
  };

  const confrimModal = (values) => {
    const { sendPort, receivePort, csPort, hModel } = values;
    const receive = (receivePort || "")
      .replaceAll(`"`, "")
      .split("\n")
      .filter((item) => item && (item || "").trim())
      .map((item) => (item || "").trim());
    const send = (sendPort || "")
      .replaceAll(`"`, "")
      .split("\n")
      .filter((item) => item && (item || "").trim())
      .map((item) => (item || "").trim());

    const csdata = (csPort || "")
      .replaceAll(`"`, "")
      .split("\n")
      .filter((item) => item && (item || "").trim())
      .map((item) => (item || "").trim());

    let res = `hModel = '${hModel}';
    arProps = autosar.api.getAUTOSARProperties(hModel);
    slMap = autosar.api.getSimulinkMapping(hModel);
    aswcPath = find(arProps,[],'AtomicComponent','PathType','FullyQualified');
    `;

    send.forEach(
      (item) =>
        (res += `
      try
      errstatus_stub_name='${item}';
         addPackageableElement(arProps,'SenderReceiverInterface','/Interface',errstatus_stub_name,...
                     'IsService',false);%创建Interface
                 add(arProps,errstatus_stub_name,'DataElements',errstatus_stub_name,'SwCalibrationAccess','NotAccessible');%创建dataElement
                 add(arProps,aswcPath{1},'SenderPorts',errstatus_stub_name,'Interface',errstatus_stub_name);%创建port
                 %mapping parameter
     fprintf('已添加:${item}\\n');
     catch exception
     fprintf('原autosar配置已存在:${item}\\n');
     end
          `)
    );

    receive.forEach(
      (item) =>
        (res += `
      try
      errstatus_stub_name='${item}';
      addPackageableElement(arProps,'SenderReceiverInterface','/Interface',errstatus_stub_name,...
                  'IsService',false);%创建Interface
              add(arProps,errstatus_stub_name,'DataElements',errstatus_stub_name,'SwCalibrationAccess','NotAccessible');%创建dataElement
              add(arProps,aswcPath{1},'ReceiverPorts',errstatus_stub_name,'Interface',errstatus_stub_name);%创建port
              %mapping parameter
              fprintf('已添加:${item}\\n');
              catch exception
              fprintf('原autosar配置已存在:${item}\\n');
     end
            `)
    );



    csdata.forEach((item) => {
      res += `
      try
      add(arProps,aswcPath{1},'ClientPorts','Event_DTCErrorName_${item}','Interface','DiagnosticMonitor');
              fprintf('已添加cs接口:${item}\\n');
              catch exception
              fprintf('原autosar配置已存在:${item}\\n');
     end
        `;
    });
    // console.log(res);

    return (
      <Modal
        title="Modal Title"
        visible={visible}
        onOk={() => setVisible(false)}
        onCancel={() => setVisible(false)}
        autoFocus={false}
        focusLock={true}
      >
        <Typography.Paragraph copyable style={{ whiteSpace: "pre-line" }}>
          {res}
        </Typography.Paragraph>
      </Modal>
    );
  };

  const autoSarMapModal = (values) => {
    const { sendPort, receivePort, csPort, hModel } = values;
    const receive = (receivePort || "")
      .replaceAll(`"`, "")
      .split("\n")
      .filter((item) => item && (item || "").trim())
      .map((item) => (item || "").trim());
    const send = (sendPort || "")
      .replaceAll(`"`, "")
      .split("\n")
      .filter((item) => item && (item || "").trim())
      .map((item) => (item || "").trim());

      const csdata = (csPort || "")
      .replaceAll(`"`, "")
      .split("\n")
      .filter((item) => item && (item || "").trim())
      .map((item) => (item || "").trim());

    let res = `hModel = '${hModel}';
    arProps = autosar.api.getAUTOSARProperties(hModel);
    slMap = autosar.api.getSimulinkMapping(hModel);
    aswcPath = find(arProps,[],'AtomicComponent','PathType','FullyQualified');
    `;

    send.forEach(
      (item) =>
        (res += `
      try
      id_stub_name='${item}';
      mapOutport(slMap,id_stub_name,id_stub_name ,id_stub_name,'ExplicitSend');
     fprintf('已map:${item}\\n');
     catch exception
     fprintf('map名字错误错误:${item}\\n');
     end
          `)
    );

    receive.forEach(
      (item) =>
        (res += `
      try
      errstatus_stub_name='${item}';
      mapInport(slMap,errstatus_stub_name,errstatus_stub_name ,errstatus_stub_name,'ExplicitReceive');
      fprintf('已map:${item}\\n');
      catch exception
      fprintf('map名字错误错误:${item}\\n');
      end
            `)
    );


    csdata.forEach((item) => {
      res += `
      try
    mapFunctionCaller(slMap,'Event_DTCErrorName_${item}_SetEventStatus','Event_DTCErrorName_${item}','SetEventStatus');
              fprintf('已映射cs接口:${item}\\n');
              catch exception
              fprintf('map名字错误:${item}\\n');
     end
        `;
    });
    // console.log(res);

    return (
      <Modal
        title="Modal Title"
        visible={autoSarMappingFlag}
        onOk={() => setAutoSarMappingFlag(false)}
        onCancel={() => setAutoSarMappingFlag(false)}
        autoFocus={false}
        focusLock={true}
      >
        <Typography.Paragraph copyable style={{ whiteSpace: "pre-line" }}>
          {res}
        </Typography.Paragraph>
      </Modal>
    );
  };

  return (
    <Form style={{ width: 600 }} autoComplete="off" form={form}>
      <FormItem
        label="modelName"
        field="hModel"
        rules={[{ required: true }]}
        extra="允许填写自定义名字"
      >
        <Select
          allowClear
          options={hModelOptions}
          placeholder="Select"
          allowCreate
        ></Select>
      </FormItem>
      <FormItem label="srPorts send" field="sendPort">
        <TextArea
          style={{ height: 200 }}
          placeholder="please enter your srPorts sender..."
        />
      </FormItem>
      <FormItem label="srPorts receive" field="receivePort">
        <TextArea
          style={{ height: 200 }}
          placeholder="please enter your srPorts receiver..."
        />
      </FormItem>

      <FormItem label="csPorts" extra="cs接口风格为JMC江铃" field="csPort">
        <TextArea
          style={{ height: 200 }}
          placeholder="please enter your csPorts..."
        />
      </FormItem>
      <FormItem wrapperCol={{ offset: 5 }}>
        {/* <Checkbox defaultChecked disabled>
          cs接口风格为JMC江铃
        </Checkbox> */}
      </FormItem>
      <FormItem wrapperCol={{ offset: 5 }} field="button">
        <Space>
          <Button onClick={onConfrim} type="primary">
            配置autosar字典
          </Button>
          <Button onClick={onConfrimAutoSarMap} type="primary">
            autosar字典映射接口
          </Button>
        </Space>
      </FormItem>
      {confrimModal(form.getFieldsValue())}
      {autoSarMapModal(form.getFieldsValue())}
    </Form>
  );
};

export default ArcoMenu;
