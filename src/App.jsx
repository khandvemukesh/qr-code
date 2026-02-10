import { useState, useRef } from "react";
import {
  Button,
  Modal,
  Form,
  Input,
  ColorPicker,
  Upload,
  QRCode,
  Space,
  Image,
  Slider,
  Select
} from "antd";
import {
  UploadOutlined,
  DownloadOutlined,
  ReloadOutlined
} from "@ant-design/icons";

const { Option } = Select;

function App() {
  const [open, setOpen] = useState(false);
  const [qrValue, setQrValue] = useState("");
  const [qrColor, setQrColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [logo, setLogo] = useState(null);
  const [size, setSize] = useState(220);
  const [level, setLevel] = useState("M");

  const qrRef = useRef(null);

  const onFinish = (values) => {
    setQrValue(values.text.trim());
    setOpen(false);
  };

  // Upload image + preview
  const handleUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => setLogo(e.target.result);
    reader.readAsDataURL(file);
    return false;
  };

  // Download QR
  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) return;

    const safeName = qrValue
      ? qrValue.replace(/[^a-z0-9]/gi, "_").toLowerCase()
      : "qr-code";

    const link = document.createElement("a");
    link.download = `${safeName}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const resetAll = () => {
    setQrValue("");
    setLogo(null);
    setQrColor("#000000");
    setBgColor("#ffffff");
    setSize(220);
    setLevel("M");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow p-6 w-full max-w-md space-y-6 text-center">

        <h1 className="text-2xl font-bold text-indigo-600">
          Advanced QR Code Generator
        </h1>

        {/* QR Preview */}
        <div ref={qrRef}>
          {qrValue ? (
            <QRCode
              value={qrValue}
              size={size}
              color={qrColor}
              bgColor={bgColor}
              icon={logo}
              iconSize={Math.min(60, size / 4)}
              errorLevel={level}
            />
          ) : (
            <div className="text-gray-400 text-sm">
              Click “Generate QR” to start
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button danger type="primary" block onClick={() => setOpen(true)}>
            Generate QR
          </Button>

          <Button
            type="primary"
            icon={<DownloadOutlined />}
            block
            disabled={!qrValue}
            onClick={downloadQR}
          >
            Download QR
          </Button>
        </div>

        <Button
          icon={<ReloadOutlined />}
          block
          onClick={resetAll}
        >
          Reset
        </Button>

        {/* Modal */}
        <Modal
          title="QR Code Settings"
          open={open}
          onCancel={() => setOpen(false)}
          footer={null}
        >
          <Form layout="vertical" onFinish={onFinish}>

            <Form.Item
              label="Text / URL"
              name="text"
              rules={[
                { required: true, message: "Please enter text or URL" }
              ]}
            >
              <Input placeholder="https://your-site.com" />
            </Form.Item>

            <Form.Item label="QR Size">
              <Slider
                min={150}
                max={350}
                value={size}
                onChange={setSize}
              />
            </Form.Item>

            <Form.Item label="Error Correction Level">
              <Select value={level} onChange={setLevel}>
                <Option value="L">Low (L)</Option>
                <Option value="M">Medium (M)</Option>
                <Option value="Q">High (Q)</Option>
                <Option value="H">Very High (H)</Option>
              </Select>
            </Form.Item>
            <div className="flex gap-4">
              <Form.Item label="QR Color">
                <ColorPicker
                  value={qrColor}
                  onChange={(c) => setQrColor(c.toHexString())}
                />
              </Form.Item>

              <Form.Item label="Background Color">
                <ColorPicker
                  value={bgColor}
                  onChange={(c) => setBgColor(c.toHexString())}
                />
              </Form.Item>
            </div>
            <Form.Item label="Center Logo">
              <Space direction="vertical">
                <Upload
                  beforeUpload={handleUpload}
                  showUploadList={false}
                  accept="image/*"
                >
                  <Button icon={<UploadOutlined />}>
                    Upload Image
                  </Button>
                </Upload>

                {logo && (
                  <Image
                    src={logo}
                    width={80}
                    preview={false}
                    style={{ borderRadius: 8 }}
                  />
                )}
              </Space>
            </Form.Item>

            <Button type="primary" htmlType="submit" block>
              Generate QR
            </Button>
          </Form>
        </Modal>

      </div>
    </div>
  );
}

export default App;
