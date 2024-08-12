import { useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Upload } from "antd";
import type { GetProp, UploadFile, UploadProps } from "antd";
import { removeFile } from "@/app/(pages)/admin/services/upload";
import { showToast } from "react-next-toast";

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

const ImageUploader = ({
  fileUploaded,
  prefix,
}: {
  fileUploaded: Function;
  prefix?: string;
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as FileType);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  const handleChange: UploadProps["onChange"] = (info) => {
    if (info.file.status === "done") {
      fileUploaded(info.file.response.data.filename);
    }
    setFileList(info.fileList);
  };
  const onRemove: UploadProps["onRemove"] = (file) => {
    const fileName = file.response.data.filename;
    removeFile(fileName)
      .then(() => {
        showToast.success("فایل حذف شد!");
      })
      .catch((e) => {
        showToast.error("خطا در حذف فایل");
      });
  };
  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );
  return (
    <>
      <Upload
        action={`/api/${prefix}/upload`}
        listType="picture-card"
        onPreview={handlePreview}
        onChange={handleChange}
        onRemove={onRemove}
      >
        {fileList.length >= 1 ? null : uploadButton}
      </Upload>
    </>
  );
};

export default ImageUploader;
