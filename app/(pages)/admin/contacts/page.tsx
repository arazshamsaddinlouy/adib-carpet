"use client";

import { v4 as uuidv4 } from "uuid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import OtherPageLayout from "../../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import { Button, Modal, Popover, Spin, Table } from "antd";
import {
  faEdit,
  faRemove,
  faUser,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { UserOutlined, SendOutlined, PhoneOutlined } from "@ant-design/icons";

import { useForm, SubmitHandler } from "react-hook-form";
import { useEffect, useState } from "react";
import { showToast } from "react-next-toast";
import { Contact } from "@prisma/client";
import styles from "./admin-contacts.module.scss";
import CustomInput from "@/app/components/custom-input/custom-input";
import {
  createContact,
  deleteContact,
  getContacts,
  updateContact,
} from "../services/contacts";

export default function AdminContacts() {
  const { register, handleSubmit, getValues, formState, setValue, resetField } =
    useForm<Contact>({
      mode: "onChange",
    });
  const [submitLoading, isSubmitLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [editId, setEditId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<Contact[]>([]);
  const deleteContactRow = (id: string) => {
    deleteContact(id)
      .then((data) => {
        if (data.status === 200 || data.status === 201) {
          fetchContactList();
          showToast.success("تماس حذف شد");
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
        آیا از حذف این تماس اطمینان دارید؟
        <div className={styles.removeRowBtn}>
          <Button type="primary" onClick={() => deleteContactRow(id)}>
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
    setValue("name", "");
    setValue("phone", "");
    setIsAddAdminModalOpen(true);
  };
  const onSubmit: SubmitHandler<Contact> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const contact: Contact = {
      id: uuidv4(),
      name: formValues.name,
      phone: formValues.phone,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    createContact(contact)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsAddAdminModalOpen(false);
          showToast.success("تماس با موفقیت اضافه شد.");
          fetchContactList();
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
  const onEditSubmit: SubmitHandler<Contact> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const id = editId;
    const contact: Contact = {
      id: id + "",
      name: formValues.name,
      phone: formValues.phone,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateContact(contact)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsEditAdminModalOpen(false);
          showToast.success("قیمت با موفقیت ویرایش شد.");
          fetchContactList();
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
  const fetchContactList = () => {
    setLoading(true);
    getContacts(page)
      .then(({ data }: { data: { data: Contact[] } }) => {
        setDataSource(data.data);
        setLoading(false);
      })
      .catch((e) => {
        showToast.error("خطا در بارگذاری اطلاعات");
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchContactList();
  }, [page]);

  const columns = [
    {
      title: "نام",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "تلفن",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "عملیات",
      dataIndex: "actions",
      key: "actions",
      render: (text: string, record: Contact) => (
        <div className={styles.btnsWrapper}>
          <Popover
            content={() => content(record.id)}
            title="حذف تماس"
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
              setValue("name", record.name + "");
              setValue("phone", record.phone);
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
      <AdminLayout activeMenu={"contacts"}>
        <Modal
          title="افزودن تماس"
          open={isAddAdminModalOpen}
          onOk={handleAddAdminOk}
          onCancel={handleAddAdminCancel}
          footer={null}
        >
          <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
            <div>
              <CustomInput
                icon={<UserOutlined />}
                placeholder="نام یا سمت"
                name={"name"}
                formState={formState}
                register={register}
                validations={{
                  required: "نام یا سمت اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول نام یا سمت ۳ کاراکتر است",
                  },
                  maxLength: {
                    value: 60,
                    message: "حداکثر طول نام یا سمت ۶۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^$|[\u0600-\u06FFa-zA-Z0-9\s]$/i,
                    message: "نام یا سمت فقط کاراکتر های فارسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<PhoneOutlined />}
                placeholder="تلفن"
                name={"phone"}
                formState={formState}
                register={register}
                validations={{
                  required: "تلفن اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول تلفن ۳ کاراکتر است",
                  },
                  maxLength: {
                    value: 40,
                    message: "حداکثر طول تلفن ۴۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^$|[0-9-\s]$/i,
                    message: "تلفن فقط عدد با کاراکتر های فارسی باشد.",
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
          title="ویرایش تماس"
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
              <CustomInput
                icon={<UserOutlined />}
                placeholder="نام یا سمت"
                name={"name"}
                formState={formState}
                register={register}
                validations={{
                  required: "نام یا سمت اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول نام یا سمت ۳ کاراکتر است",
                  },
                  maxLength: {
                    value: 60,
                    message: "حداکثر طول نام یا سمت ۶۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^$|[0-9-\s]{3,60}$/i,
                    message: "نام یا سمت فقط کاراکتر های فارسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<PhoneOutlined />}
                placeholder="تلفن"
                name={"phone"}
                formState={formState}
                register={register}
                validations={{
                  required: "تلفن اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول تلفن ۳ کاراکتر است",
                  },
                  maxLength: {
                    value: 40,
                    message: "حداکثر طول تلفن ۴۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^$|[A-Z0-9-\s]{3,40}$/i,
                    message: "تلفن فقط عدد با کاراکتر های فارسی باشد.",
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
            <FontAwesomeIcon icon={faUser} /> لیست تماس ها
          </div>
        </div>
        <div className={styles.addRow}>
          <Button onClick={showAddAdminModal} className={styles.addAdminBtn}>
            <FontAwesomeIcon icon={faPlus} />
            افزودن تماس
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
