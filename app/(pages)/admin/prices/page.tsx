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
import {
  UserOutlined,
  SendOutlined,
  PayCircleOutlined,
} from "@ant-design/icons";

import { useForm, SubmitHandler } from "react-hook-form";
import { useEffect, useState } from "react";
import { showToast } from "react-next-toast";
import { Price } from "@prisma/client";
import styles from "./admin-prices.module.scss";
import CustomInput from "@/app/components/custom-input/custom-input";
import {
  createPrice,
  deletePrice,
  getPrices,
  updatePrice,
} from "../services/prices";

export default function AdminPrices() {
  const { register, handleSubmit, getValues, formState, setValue, resetField } =
    useForm<Price>({
      mode: "onChange",
    });
  const [submitLoading, isSubmitLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [editId, setEditId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<Price[]>([]);
  const deletePriceRow = (id: string) => {
    deletePrice(id)
      .then((data) => {
        if (data.status === 200 || data.status === 201) {
          fetchPricesList();
          showToast.success("قیمت حذف شد");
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
        آیا از حذف این قیمت اطمینان دارید؟
        <div className={styles.removeRowBtn}>
          <Button type="primary" onClick={() => deletePriceRow(id)}>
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
    setValue("price", "");
    setIsAddAdminModalOpen(true);
  };
  const onSubmit: SubmitHandler<Price> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const price: Price = {
      id: uuidv4(),
      name: formValues.name,
      price: formValues.price,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    createPrice(price)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsAddAdminModalOpen(false);
          showToast.success("قیمت با موفقیت اضافه شد.");
          fetchPricesList();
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
  const onEditSubmit: SubmitHandler<Price> = (data) => {
    const formValues = getValues();
    isSubmitLoading(true);
    const id = editId;
    const price: Price = {
      id: id + "",
      name: formValues.name,
      price: formValues.price,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updatePrice(price)
      .then((data) => {
        isSubmitLoading(false);
        if (data.status === 200 || data.status === 201) {
          isSubmitLoading(false);
          setIsEditAdminModalOpen(false);
          showToast.success("قیمت با موفقیت ویرایش شد.");
          fetchPricesList();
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
  const fetchPricesList = () => {
    setLoading(true);
    getPrices(page)
      .then(({ data }: { data: { data: Price[] } }) => {
        setDataSource(data.data);
        setLoading(false);
      })
      .catch((e) => {
        showToast.error("خطا در بارگذاری اطلاعات");
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchPricesList();
  }, [page]);

  const columns = [
    {
      title: "نام",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "قیمت",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "عملیات",
      dataIndex: "actions",
      key: "actions",
      render: (text: string, record: Price) => (
        <div className={styles.btnsWrapper}>
          <Popover
            content={() => content(record.id)}
            title="حذف قیمت"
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
              setValue("price", record.price);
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
      <AdminLayout activeMenu={"prices"}>
        <Modal
          title="افزودن قیمت"
          open={isAddAdminModalOpen}
          onOk={handleAddAdminOk}
          onCancel={handleAddAdminCancel}
          footer={null}
        >
          <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
            <div>
              <CustomInput
                icon={<UserOutlined />}
                placeholder="خدمات"
                name={"name"}
                formState={formState}
                register={register}
                validations={{
                  required: "خدمات اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول خدمات ۳ کاراکتر است",
                  },
                  maxLength: {
                    value: 60,
                    message: "حداکثر طول خدمات ۶۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^$|[\u0600-\u06FFa-zA-Z0-9\s]$/i,
                    message: "خدمات فقط کاراکتر های فارسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<PayCircleOutlined />}
                placeholder="قیمت"
                name={"price"}
                formState={formState}
                register={register}
                validations={{
                  required: "قیمت اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول قیمت ۳ کاراکتر است",
                  },
                  maxLength: {
                    value: 40,
                    message: "حداکثر طول قیمت ۴۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^$|[\u0600-\u06FFa-zA-Z0-9\s]$/i,
                    message: "قیمت فقط عدد با کاراکتر های فارسی باشد.",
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
          title="ویرایش قیمت"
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
                placeholder="خدمات"
                name={"name"}
                formState={formState}
                register={register}
                validations={{
                  required: "خدمات اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول خدمات ۳ کاراکتر است",
                  },
                  maxLength: {
                    value: 60,
                    message: "حداکثر طول خدمات ۶۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^$|[\u0600-\u06FFa-zA-Z0-9\s]{3,60}$/i,
                    message: "خدمات فقط کاراکتر های فارسی باشد",
                  },
                }}
              />
            </div>
            <div>
              <CustomInput
                icon={<PayCircleOutlined />}
                placeholder="قیمت"
                name={"price"}
                formState={formState}
                register={register}
                validations={{
                  required: "قیمت اجباری است",
                  minLength: {
                    value: 3,
                    message: "حداقل طول قیمت ۳ کاراکتر است",
                  },
                  maxLength: {
                    value: 40,
                    message: "حداکثر طول قیمت ۴۰ کاراکتر است",
                  },
                  pattern: {
                    value: /^$|[\u0600-\u06FFa-zA-Z0-9\s]{3,60}$/i,
                    message: "قیمت فقط عدد با کاراکتر های فارسی باشد.",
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
            <FontAwesomeIcon icon={faUser} /> لیست قیمت
          </div>
        </div>
        <div className={styles.addRow}>
          <Button onClick={showAddAdminModal} className={styles.addAdminBtn}>
            <FontAwesomeIcon icon={faPlus} />
            افزودن قیمت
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
