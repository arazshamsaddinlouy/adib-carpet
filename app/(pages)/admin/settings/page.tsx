"use client";

import { v4 as uuidv4 } from "uuid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import OtherPageLayout from "../../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import styles from "./admin-users.module.scss";
import { Button, Modal, Popover, Spin, Table } from "antd";
import {
  faEdit,
  faRemove,
  faUser,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import {
  UserOutlined,
  MailOutlined,
  SendOutlined,
  LockFilled,
  FileTextOutlined,
} from "@ant-design/icons";

import { useForm, SubmitHandler } from "react-hook-form";
import { useEffect, useState } from "react";
import { showToast } from "react-next-toast";
import { Setting } from "@prisma/client";
import CustomInput from "@/app/components/custom-input/custom-input";
import {
  createSetting,
  deleteSetting,
  getSettings,
  updateSetting,
} from "../services/setting";

export default function AdminSettings() {
  const { register, handleSubmit, getValues, formState, setValue } =
    useForm<Setting>({
      mode: "onChange",
    });
  const [submitLoading, isSubmitLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [editId, setEditId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<Setting[]>([]);
  const deleteSettingRow = (id: string) => {
    deleteSetting(id)
      .then((data) => {
        if (data.status === 200 || data.status === 201) {
          fetchSettings();
          showToast.success("تنظیمات حذف شد");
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
        آیا از حذف این تنظیمات اطمینان دارید؟
        <div className={styles.removeRowBtn}>
          <Button type="primary" onClick={() => deleteSettingRow(id)}>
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
    setValue("email", "");
    setValue("phone", "");
    setValue("address", "");
    setValue("workingHours", "");
    setValue("smsNumber", "");
    setIsAddAdminModalOpen(true);
  };
  const onSubmit: SubmitHandler<Setting> = () => {
    const formValues = getValues();
    isSubmitLoading(true);
    const setting: Setting = {
      id: uuidv4(),
      email: formValues.email,
      phone: formValues.phone,
      address: formValues.address,
      workingHours: formValues.workingHours,
      smsNumber: formValues.smsNumber,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    createSetting(setting)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsAddAdminModalOpen(false);
          showToast.success("تنظیمات با موفقیت اضافه شد.");
          fetchSettings();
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
  const onEditSubmit: SubmitHandler<Setting> = () => {
    const formValues = getValues();
    isSubmitLoading(true);
    const id = editId;
    const setting: Setting = {
      id: id + "",
      email: formValues.email,
      phone: formValues.phone,
      address: formValues.address,
      workingHours: formValues.workingHours,
      smsNumber: formValues.smsNumber,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateSetting(setting)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsEditAdminModalOpen(false);
          showToast.success("تنظیمات با موفقیت ویرایش شد.");
          fetchSettings();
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
  const fetchSettings = () => {
    setLoading(true);
    getSettings(page)
      .then(({ data }: { data: { data: Setting[] } }) => {
        setDataSource(data.data);
        setLoading(false);
      })
      .catch((e) => {
        showToast.error("خطا در بارگذاری اطلاعات");
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchSettings();
  }, [page]);

  const columns = [
    {
      title: "تلفن",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "آدرس",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "ساعات کاری",
      dataIndex: "workingHours",
      key: "workingHours",
    },
    {
      title: "سامانه پیامکی",
      dataIndex: "smsNumber",
      key: "smsnumber",
    },
    {
      title: "ایمیل",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "عملیات",
      dataIndex: "actions",
      key: "actions",
      render: (text: string, record: Setting) => (
        <div className={styles.btnsWrapper}>
          <Popover
            content={() => content(record.id)}
            title="حذف تنظیمات"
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
              setValue("phone", record.phone);
              setValue("address", record.address);
              setValue("email", record.email);
              setValue("workingHours", record.workingHours);
              setValue("smsNumber", record.smsNumber);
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
      <AdminLayout activeMenu={"settings"}>
        <Modal
          title="افزودن تنظیمات"
          open={isAddAdminModalOpen}
          onOk={handleAddAdminOk}
          onCancel={handleAddAdminCancel}
          footer={null}
        >
          <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
            <div>
              <CustomInput
                icon={<UserOutlined />}
                placeholder="تلفن تماس"
                name={"phone"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 13,
                    message: "حداکثر طول تلفن ۱۳ کاراکتر است",
                  },
                  pattern: {
                    value: /^[0-9]$/i,
                    message: "تلفن فقط کاراکتر های انگلیسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<LockFilled />}
                placeholder="آدرس"
                name={"address"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 300,
                    message: "حداکثر طول آدرس ۳۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]$/i,
                    message: "آدرس فقط کاراکتر های انگلیسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<LockFilled />}
                placeholder="ساعات کاری"
                name={"workingHours"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 200,
                    message: "حداکثر طول ساعات کاری ۲۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]$/i,
                    message: "ساعات کاری معتبر نیست",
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
                  maxLength: {
                    value: 200,
                    message: "حداکثر طول ایمیل ۲۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]$/i,
                    message: "ایمیل معتبر نیست",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<FileTextOutlined />}
                placeholder="سامانه پیامکی"
                name={"smsNumber"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 200,
                    message: "حداکثر طول سامانه پیامکی ۲۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[0-9]$/i,
                    message: "سامانه پیامکی معتبر نیست",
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
          title="ویرایش تنظیمات"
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
                placeholder="تلفن تماس"
                name={"phone"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 13,
                    message: "حداکثر طول تلفن ۱۳ کاراکتر است",
                  },
                  pattern: {
                    value: /^[0-9]$/i,
                    message: "تلفن فقط کاراکتر های انگلیسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<LockFilled />}
                placeholder="آدرس"
                name={"address"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 300,
                    message: "حداکثر طول آدرس ۳۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]$/i,
                    message: "آدرس فقط کاراکتر های انگلیسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<LockFilled />}
                placeholder="ساعات کاری"
                name={"workingHours"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 200,
                    message: "حداکثر طول ساعات کاری ۲۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[\u0600-\u06FFa-zA-Z0-9\s]$/i,
                    message: "ساعات کاری معتبر نیست",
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
                  maxLength: {
                    value: 200,
                    message: "حداکثر طول ایمیل ۲۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]$/i,
                    message: "ایمیل معتبر نیست",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<FileTextOutlined />}
                placeholder="سامانه پیامکی"
                name={"smsNumber"}
                formState={formState}
                register={register}
                validations={{
                  maxLength: {
                    value: 200,
                    message: "حداکثر طول سامانه پیامکی ۲۰۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^[0-9]$/i,
                    message: "سامانه پیامکی معتبر نیست",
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
            <FontAwesomeIcon icon={faUser} /> لیست تنظیماتان
          </div>
        </div>
        <div className={styles.addRow}>
          <Button onClick={showAddAdminModal} className={styles.addAdminBtn}>
            <FontAwesomeIcon icon={faPlus} />
            افزودن تنظیمات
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
