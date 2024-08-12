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
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  SendOutlined,
} from "@ant-design/icons";

import { useForm, SubmitHandler } from "react-hook-form";
import { useEffect, useState } from "react";
import {
  createArticle,
  deleteArticle,
  getArticles,
  updateArticle,
} from "../services/article";
import { showToast } from "react-next-toast";
import { Article } from "@prisma/client";
import CustomInput from "@/app/components/custom-input/custom-input";
import CustomTextArea from "@/app/components/custom-textarea/custom-textarea";
import ImageUploader from "@/app/components/image-uploader/image-uploader";
import Image from "next/image";

export default function AdminGalleries() {
  const { register, handleSubmit, getValues, formState, setValue } =
    useForm<Article>({
      mode: "onChange",
    });
  const [submitLoading, isSubmitLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [editId, setEditId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<Article[]>([]);
  const deleteArticleAccount = (id: string) => {
    deleteArticle(id)
      .then((data) => {
        if (data.status === 200 || data.status === 201) {
          fetchArticle();
          showToast.success("مقاله حذف شد");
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
        آیا از حذف این مقاله اطمینان دارید؟
        <div className={styles.removeRowBtn}>
          <Button type="primary" onClick={() => deleteArticleAccount(id)}>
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
    setValue("brief", "");
    setValue("content", "");
    setValue("image", "");
    setIsAddAdminModalOpen(true);
  };
  const onSubmit: SubmitHandler<Article> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const article: Article = {
      id: uuidv4(),
      title: formValues.title,
      brief: formValues.brief,
      content: formValues.content,
      image: formValues.image,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    createArticle(article)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsAddAdminModalOpen(false);
          setValue("title", "");
          setValue("brief", "");
          setValue("content", "");
          setValue("image", "");
          showToast.success("مقاله با موفقیت اضافه شد.");
          fetchArticle();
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
  const onEditSubmit: SubmitHandler<Article> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const id = editId;
    const article: Article = {
      id: id + "",
      title: formValues.title,
      brief: formValues.brief,
      content: formValues.content,
      image: formValues.image,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateArticle(article)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsEditAdminModalOpen(false);
          showToast.success("مقاله با موفقیت ویرایش شد.");
          fetchArticle();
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
  const fetchArticle = () => {
    setLoading(true);
    getArticles(page)
      .then(({ data }: { data: { data: Article[] } }) => {
        setDataSource(data.data);
        setLoading(false);
      })
      .catch((e) => {
        showToast.error("خطا در بارگذاری اطلاعات");
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchArticle();
  }, [page]);

  const columns = [
    {
      title: "عکس",
      dataIndex: "image",
      key: "image",
      render: (text: string, record: Article) => {
        return (
          <Image
            src={`/uploads/galleries/${record.image}`}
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
      render: (text: string, record: Article) => (
        <div className={styles.btnsWrapper}>
          <Popover
            content={() => content(record.id)}
            title="حذف مقاله"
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
              setValue("brief", record.brief);
              setValue("content", record.content);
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
    <OtherPageLayout>
      <AdminLayout activeMenu={"articles"}>
        <Modal
          title="افزودن مقاله"
          open={isAddAdminModalOpen}
          onOk={handleAddAdminOk}
          onCancel={handleAddAdminCancel}
          footer={null}
        >
          <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
            <div>
              <ImageUploader fileUploaded={fileUploaded} prefix="galleries" />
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
                    message: "حداقل طول عنوان ۶۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]{3,60}$/i,
                    message: "عنوان صحیح نمیباشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomTextArea
                icon={<MailOutlined />}
                placeholder="خلاصه"
                name={"brief"}
                formState={formState}
                register={register}
                validations={{
                  required: "خلاصه اجباری است",
                  minLength: {
                    value: 20,
                    message: "حداقل طول خلاصه ۲۰ کاراکتر است",
                  },
                  maxLength: {
                    value: 200,
                    message: "حداقل طول خلاصه ۲۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]{20,200}$/i,
                    message: "عنوان صحیح نمیباشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomTextArea
                icon={<MailOutlined />}
                placeholder="توضیحات"
                name={"content"}
                formState={formState}
                register={register}
                validations={{
                  required: "توضیحات اجباری است",
                  minLength: {
                    value: 20,
                    message: "حداقل طول توضیحات ۲۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]{20,}$/i,
                    message: "توضیحات صحیح نمیباشد",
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
              disabled={
                !formState.isDirty || !formState.isValid || submitLoading
              }
            >
              ثبت
            </Button>
          </form>
        </Modal>
        <Modal
          title="ویرایش مقاله"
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
              <ImageUploader fileUploaded={fileUploaded} prefix="galleries" />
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
                    message: "حداقل طول عنوان ۶۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]{3,60}$/i,
                    message: "عنوان صحیح نمیباشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomTextArea
                icon={<MailOutlined />}
                placeholder="خلاصه"
                name={"brief"}
                formState={formState}
                register={register}
                validations={{
                  required: "خلاصه اجباری است",
                  minLength: {
                    value: 20,
                    message: "حداقل طول خلاصه ۲۰ کاراکتر است",
                  },
                  maxLength: {
                    value: 200,
                    message: "حداقل طول خلاصه ۲۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]{20,200}$/i,
                    message: "عنوان صحیح نمیباشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomTextArea
                icon={<MailOutlined />}
                placeholder="توضیحات"
                name={"content"}
                formState={formState}
                register={register}
                validations={{
                  required: "توضیحات اجباری است",
                  minLength: {
                    value: 20,
                    message: "حداقل طول توضیحات ۲۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]{20,}$/i,
                    message: "توضیحات صحیح نمیباشد",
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
              disabled={
                !formState.isDirty || !formState.isValid || submitLoading
              }
            >
              ثبت
            </Button>
          </form>
        </Modal>
        <div className={styles.headerContent}>
          <div className={styles.tableTitle}>
            <FontAwesomeIcon icon={faFileAlt} /> لیست مقالات
          </div>
        </div>
        <div className={styles.addRow}>
          <Button onClick={showAddAdminModal} className={styles.addAdminBtn}>
            <FontAwesomeIcon icon={faPlus} />
            افزودن مقاله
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
          className={styles.table}
        />
      </AdminLayout>
    </OtherPageLayout>
  );
}
