"use client";

import { v4 as uuidv4 } from "uuid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import OtherPageLayout from "../../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import styles from "./admin-galleries.module.scss";
import { Button, Modal, Popover, Spin, Table } from "antd";
import {
  faEdit,
  faRemove,
  faFileAlt,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { UserOutlined, MailOutlined, SendOutlined } from "@ant-design/icons";

import { useForm, SubmitHandler } from "react-hook-form";
import { useEffect, useState } from "react";
import { showToast } from "react-next-toast";
import { Gallery } from "@prisma/client";
import CustomInput from "@/app/components/custom-input/custom-input";
import ImageUploader from "@/app/components/image-uploader/image-uploader";
import Image from "next/image";
import {
  createGallery,
  deleteGallery,
  getGalleries,
  updateGallery,
} from "../services/gallery";
import Pagination from "@/app/components/pagination/Pagination";

export const runtime = "edge";
export const dynamic = "force-dynamic";
export default function AdminGalleries() {
  const { register, handleSubmit, getValues, formState, setValue } =
    useForm<Gallery>({
      mode: "onChange",
    });
  const [submitLoading, isSubmitLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [meta, setMeta] = useState<any>();
  const [editId, setEditId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<Gallery[]>([]);
  const deleteGalleryRow = (id: string) => {
    deleteGallery(id)
      .then((data) => {
        if (data.status === 200 || data.status === 201) {
          fetchGalleries();
          showToast.success("گالری حذف شد");
        } else {
          showToast.error(data.data.message);
        }
      })
      .catch((e) => {
        showToast.error(
          e?.response?.data?.errors
            ? e?.response?.data?.errors[0]
            : e.response.data.message
        );
      });
  };
  const content = (id: string) => {
    return (
      <div>
        آیا از حذف این گالری اطمینان دارید؟
        <div className={styles.removeRowBtn}>
          <Button type="primary" onClick={() => deleteGalleryRow(id)}>
            بله
          </Button>
          <Button>خیر</Button>
        </div>
      </div>
    );
  };
  const [isAddAdminModalOpen, setIsAddAdminModalOpen] =
    useState<boolean>(false);
  const [isEditAdminModalOpen, setIsEditAdminModalOpen] =
    useState<boolean>(false);
  useState<boolean>(false);
  const showEditAdminModal = () => {
    setIsEditAdminModalOpen(true);
  };

  const handleEditAdminOk = () => {
    setIsEditAdminModalOpen(false);
  };

  const handleEditAdminCancel = () => {
    setIsEditAdminModalOpen(false);
  };

  const handleAddAdminOk = () => {
    setIsAddAdminModalOpen(false);
  };

  const handleAddAdminCancel = () => {
    setIsAddAdminModalOpen(false);
  };

  const showAddAdminModal = () => {
    setValue("title", "");
    setValue("image", "");
    setIsAddAdminModalOpen(true);
  };
  const onSubmit: SubmitHandler<Gallery> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const gallery: Gallery = {
      id: uuidv4(),
      title: formValues.title,
      image: formValues.image,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    createGallery(gallery)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsAddAdminModalOpen(false);
          setValue("title", "");
          setValue("image", "");
          showToast.success("گالری با موفقیت اضافه شد.");
          fetchGalleries();
        } else {
          showToast.error(data.data.message);
        }
      })
      .catch((e) => {
        isSubmitLoading(false);
        showToast.error(
          e?.response?.data?.errors
            ? e?.response?.data?.errors[0]
            : e.response.data.message
        );
      });
  };
  const onEditSubmit: SubmitHandler<Gallery> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const id = editId;
    const gallery: Gallery = {
      id: id + "",
      title: formValues.title,
      image: formValues.image,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateGallery(gallery)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsEditAdminModalOpen(false);
          showToast.success("گالری با موفقیت ویرایش شد.");
          fetchGalleries();
        } else {
          showToast.error(data.data.message);
        }
      })
      .catch((e) => {
        isSubmitLoading(false);
        showToast.error(
          e?.response?.data?.errors
            ? e?.response?.data?.errors[0]
            : e.response.data.message
        );
      });
  };
  const fileUploaded = (fileName: string) => {
    setValue("image", fileName);
  };
  const fetchGalleries = () => {
    setLoading(true);
    getGalleries(page)
      .then(({ data }: { data: { data: Gallery[]; meta: any } }) => {
        setDataSource(data.data);
        setMeta(data.meta);
        setLoading(false);
      })
      .catch((e) => {
        showToast.error("خطا در بارگذاری اطلاعات");
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchGalleries();
  }, [page]);

  const columns = [
    {
      title: "عکس",
      dataIndex: "image",
      key: "image",
      render: (text: string, record: Gallery) => {
        return record.image.indexOf(".mp4") >= 0 ? (
          <div className={styles.videoBox}>ویدئو</div>
        ) : (
          <Image
            src={`${process.env.NEXT_PUBLIC_IMAGE}/uploads/galleries/${record.image}`}
            alt={record.title}
            width={75}
            height={75}
            className={styles.imageTableRow}
          />
        );
      },
    },
    {
      title: "عنوان",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "خلاصه",
      dataIndex: "brief",
      key: "brief",
    },
    {
      title: "Actions",
      dataIndex: "actions",
      key: "actions",
      render: (text: string, record: Gallery) => (
        <div className={styles.btnsWrapper}>
          <Popover
            content={() => content(record.id)}
            title="حذف گالری"
            trigger="click"
          >
            <Button className={styles.deleteBtn} type="dashed">
              <FontAwesomeIcon icon={faRemove} />
              حذف
            </Button>
          </Popover>
          <Button
            className={styles.editBtn}
            type="primary"
            onClick={() => {
              setValue("title", record.title);
              setValue("image", record.image);
              setEditId(record.id);
              showEditAdminModal();
            }}
          >
            <FontAwesomeIcon icon={faEdit} />
            ویرایش
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout activeMenu={"galleries"}>
      <Modal
        title="افزودن گالری"
        open={isAddAdminModalOpen}
        onOk={handleAddAdminOk}
        onCancel={handleAddAdminCancel}
        footer={null}
      >
        <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
          <div>
            <ImageUploader fileUploaded={fileUploaded} prefix="gallery" />
          </div>
          <div>
            <CustomInput
              icon={<UserOutlined />}
              placeholder="عنوان"
              name={"title"}
              formState={formState}
              register={register}
              validations={{
                required: "عنوان اجباری است",
                minLength: {
                  value: 3,
                  message: "حداقل طول عنوان ۳ کاراکتر است",
                },
                maxLength: {
                  value: 60,
                  message: "حداکثر طول عنوان ۶۰ کاراکتر است",
                },
                pattern: {
                  value: /^[\u0600-\u06FFa-zA-Z0-9\s]{3,60}$/i,
                  message: "عنوان صحیح نمیباشد",
                },
              }}
            />
          </div>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={submitLoading}
            className={styles.submitBtn}
            icon={<SendOutlined />}
            disabled={!formState.isDirty || !formState.isValid || submitLoading}
          >
            ثبت
          </Button>
        </form>
      </Modal>
      <Modal
        title="ویرایش گالری"
        open={isEditAdminModalOpen}
        onOk={handleEditAdminOk}
        onCancel={handleEditAdminCancel}
        footer={null}
      >
        <form
          className={styles.loginForm}
          onSubmit={handleSubmit(onEditSubmit)}
        >
          <div>
            <ImageUploader fileUploaded={fileUploaded} prefix="gallery" />
          </div>
          <div>
            <CustomInput
              icon={<UserOutlined />}
              placeholder="عنوان"
              name={"title"}
              formState={formState}
              register={register}
              validations={{
                required: "عنوان اجباری است",
                minLength: {
                  value: 3,
                  message: "حداقل طول عنوان ۳ کاراکتر است",
                },
                maxLength: {
                  value: 60,
                  message: "حداکثر طول عنوان ۶۰ کاراکتر است",
                },
                pattern: {
                  value: /^[\u0600-\u06FFa-zA-Z0-9\s]{3,60}$/i,
                  message: "عنوان صحیح نمیباشد",
                },
              }}
            />
          </div>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={submitLoading}
            className={styles.submitBtn}
            icon={<SendOutlined />}
            disabled={!formState.isDirty || !formState.isValid || submitLoading}
          >
            ثبت
          </Button>
        </form>
      </Modal>
      <div className={styles.headerContent}>
        <div className={styles.tableTitle}>
          <FontAwesomeIcon icon={faFileAlt} /> لیست گالری
        </div>
      </div>
      <div className={styles.addRow}>
        <Button onClick={showAddAdminModal} className={styles.addAdminBtn}>
          <FontAwesomeIcon icon={faPlus} />
          افزودن گالری
        </Button>
      </div>
      <Table
        dataSource={dataSource}
        columns={columns}
        loading={{
          indicator: (
            <div>
              <Spin />
            </div>
          ),
          spinning: loading,
        }}
        pagination={false}
        className={styles.table}
      />
      <Pagination
        pageCount={meta?.pageCount || 1}
        handlePage={(p: number) => setPage(p)}
      />
    </AdminLayout>
  );
}
