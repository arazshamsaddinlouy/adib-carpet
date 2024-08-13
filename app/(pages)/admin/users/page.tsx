"use client";

import { v4 as uuidv4 } from "uuid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import OtherPageLayout from "../../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import styles from "./admin-users.module.scss";
import { Button, Input, Modal, Popover, Spin, Table } from "antd";
import {
  faEdit,
  faRemove,
  faUser,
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
  createAdmins,
  deleteUser,
  getAdmins,
  updateAdmins,
} from "../services/admin";
import { showToast } from "react-next-toast";
import { User } from "@prisma/client";
import CustomInput from "@/app/components/custom-input/custom-input";

export default function AdminSettings() {
  const { register, handleSubmit, getValues, formState, setValue, resetField } =
    useForm<User>({
      mode: "onChange",
    });
  const [submitLoading, isSubmitLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [editId, setEditId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<User[]>([]);
  const deleteUserAccount = (id: string) => {
    deleteUser(id)
      .then((data) => {
        if (data.status === 200 || data.status === 201) {
          fetchAdmin();
          showToast.success("مدیر حذف شد");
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
        آیا از حذف این مدیر اطمینان دارید؟
        <div className={styles.removeRowBtn}>
          <Button type="primary" onClick={() => deleteUserAccount(id)}>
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
    setValue("email", "");
    setIsAddAdminModalOpen(true);
  };
  const onSubmit: SubmitHandler<User> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const user: User = {
      id: uuidv4(),
      name: formValues.name,
      email: formValues.email,
      password: formValues.password,
      emailVerified: new Date(),
      image: "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    createAdmins(user)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsAddAdminModalOpen(false);
          showToast.success("ادمین با موفقیت اضافه شد.");
          fetchAdmin();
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
  const onEditSubmit: SubmitHandler<User> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const id = editId;
    const user: User = {
      id: id + "",
      name: formValues.name,
      email: formValues.email,
      password: formValues.password,
      emailVerified: new Date(),
      image: "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateAdmins(user)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsEditAdminModalOpen(false);
          showToast.success("ادمین با موفقیت ویرایش شد.");
          fetchAdmin();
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
  const fetchAdmin = () => {
    setLoading(true);
    getAdmins(page)
      .then(({ data }: { data: { data: User[] } }) => {
        setDataSource(data.data);
        setLoading(false);
      })
      .catch((e) => {
        showToast.error("خطا در بارگذاری اطلاعات");
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchAdmin();
  }, [page]);

  const columns = [
    {
      title: "نام",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "پست الکترونیک",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "عملیات",
      dataIndex: "actions",
      key: "actions",
      render: (text: string, record: User) => (
        <div className={styles.btnsWrapper}>
          <Popover
            content={() => content(record.id)}
            title="حذف مدیر"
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
              setValue("name", record.name);
              setValue("email", record.email);
              setEditId(record.id);
              resetField("password");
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
      <AdminLayout activeMenu={"users"}>
        <Modal
          title="افزودن مدیر"
          open={isAddAdminModalOpen}
          onOk={handleAddAdminOk}
          onCancel={handleAddAdminCancel}
          footer={null}
        >
          <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
            <div>
              <CustomInput
                icon={<UserOutlined />}
                placeholder="نام"
                name={"name"}
                formState={formState}
                register={register}
                validations={{
                  required: "نام اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول نام ۳ کاراکتر است",
                  },
                  pattern: {
                    value: /@"^([\u0600-\u06FF]+\s?)+$"/,
                    message: "نام فقط کاراکتر های فارسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<MailOutlined />}
                placeholder="ایمیل"
                name={"email"}
                formState={formState}
                register={register}
                validations={{
                  required: "ایمیل اجباری است",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "ایمیل معتبر نمیباشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<LockOutlined />}
                placeholder="رمز عبور"
                name={"password"}
                formState={formState}
                register={register}
                validations={{
                  required: "رمز عبور اجباری است",
                  minLength: {
                    value: 6,
                    message: "حداقل طول رمز عبور ۶ کاراکتر است",
                  },
                  maxLength: {
                    value: 22,
                    message: "حداکثر طول رمز عبور ۲۲ کاراکتر است",
                  },
                  pattern: {
                    value: /^[a-zA-Z0-9_]{6,22}$/i,
                    message: "رمز عبور فقط کاراکتر های انگلیسی باشد",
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
          title="ویرایش مدیر"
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
                placeholder="نام"
                name={"name"}
                formState={formState}
                register={register}
                validations={{
                  required: "نام اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول نام ۳ کاراکتر است",
                  },
                  pattern: {
                    value: /@"^([\u0600-\u06FF]+\s?)+$"/,
                    message: "نام فقط کاراکتر های فارسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<MailOutlined />}
                placeholder="ایمیل"
                name={"email"}
                formState={formState}
                register={register}
                validations={{
                  required: "ایمیل اجباری است",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "ایمیل معتبر نمیباشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<LockOutlined />}
                placeholder="رمز عبور"
                name={"password"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 22,
                    message: "حداکثر طول رمز عبور ۲۲ کاراکتر است",
                  },
                  pattern: {
                    value: /^[a-zA-Z0-9_]{0,22}$/i,
                    message: "رمز عبور فقط کاراکتر های انگلیسی باشد",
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
              ویرایش
            </Button>
          </form>
        </Modal>
        <div className={styles.headerContent}>
          <div className={styles.tableTitle}>
            <FontAwesomeIcon icon={faUser} /> لیست مدیران
          </div>
        </div>
        <div className={styles.addRow}>
          <Button onClick={showAddAdminModal} className={styles.addAdminBtn}>
            <FontAwesomeIcon icon={faPlus} />
            افزودن مدیر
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
