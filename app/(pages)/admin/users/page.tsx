"use client";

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
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";

import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import { getAdmins } from "../services/admin";
import { showToast } from "react-next-toast";
import { User } from "@prisma/client";
import CustomInput from "@/app/components/custom-input/custom-input";
const content = (
  <div>
    <p>Content</p>
    <p>Content</p>
  </div>
);
export default function AdminUsers() {
  const { register, handleSubmit, getValues, formState } = useForm<User>({
    mode: "onChange",
  });
  const onSubmit: SubmitHandler<User> = (data) => {
    const formValues = getValues();
  };

  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<User[]>([]);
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

  const showAddAdminModal = () => {
    setIsAddAdminModalOpen(true);
  };

  const handleAddAdminOk = () => {
    setIsAddAdminModalOpen(false);
  };

  const handleAddAdminCancel = () => {
    setIsAddAdminModalOpen(false);
  };

  useEffect(() => {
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
      title: "Actions",
      dataIndex: "actions",
      key: "actions",
      render: () => (
        <div className={styles.btnsWrapper}>
          <Popover content={content} title="حذف کاربر" trigger="click">
            <Button className={styles.deleteBtn} type="dashed">
              <FontAwesomeIcon icon={faRemove} />
              حذف
            </Button>
          </Popover>
          <Button
            className={styles.editBtn}
            type="primary"
            onClick={showEditAdminModal}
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
                    value: /^[a-zA-Z]+$/i,
                    message: "نام فقط کاراکتر های انگلیسی باشد",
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
                }}
              />
            </div>
            <button
              type="submit"
              disabled={!formState.isDirty || !formState.isValid}
            >
              ورود
            </button>
          </form>
        </Modal>
        <Modal
          title="ویرایش کاربر"
          open={isEditAdminModalOpen}
          onOk={handleEditAdminOk}
          onCancel={handleEditAdminCancel}
        >
          <p>Some contents...</p>
          <p>Some contents...</p>
          <p>Some contents...</p>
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
