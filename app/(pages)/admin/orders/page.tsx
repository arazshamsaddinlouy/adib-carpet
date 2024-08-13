"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import OtherPageLayout from "../../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import styles from "./admin-orders.module.scss";
import { Button, Popover, Spin, Table } from "antd";
import { faRemove, faFileAlt } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { showToast } from "react-next-toast";
import { Order } from "@prisma/client";
import { deleteOrders, getOrders } from "../services/order";

export default function AdminOrders() {
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [dataSource, setDataSource] = useState<Order[]>([]);
  const deleteOrderRow = (id: string) => {
    deleteOrders(id)
      .then((data) => {
        if (data.status === 200 || data.status === 201) {
          fetchOrders();
          showToast.success("سفارشات حذف شد");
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
        آیا از حذف این سفارشات اطمینان دارید؟
        <div className={styles.removeRowBtn}>
          <Button type="primary" onClick={() => deleteOrderRow(id)}>
            بله
          </Button>
          <Button>خیر</Button>
        </div>
      </div>
    );
  };

  const fetchOrders = () => {
    setLoading(true);
    getOrders(page)
      .then(({ data }: { data: { data: Order[] } }) => {
        setDataSource(data.data);
        setLoading(false);
      })
      .catch((e) => {
        showToast.error("خطا در بارگذاری اطلاعات");
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchOrders();
  }, [page]);

  const columns = [
    {
      title: "نام",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "نام خانوادگی",
      dataIndex: "family",
      key: "family",
    },
    {
      title: "تلفن تماس",
      dataIndex: "contact",
      key: "contact",
    },
    {
      title: "آدرس",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "توضیحات",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Actions",
      dataIndex: "actions",
      key: "actions",
      render: (text: string, record: Order) => (
        <div className={styles.btnsWrapper}>
          <Popover
            content={() => content(record.id)}
            title="حذف سفارش"
            trigger="click"
          >
            <Button className={styles.deleteBtn} type="dashed">
              <FontAwesomeIcon icon={faRemove} />
              حذف
            </Button>
          </Popover>
        </div>
      ),
    },
  ];

  return (
    <OtherPageLayout>
      <AdminLayout activeMenu={"سفارشات"}>
        <div className={styles.headerContent}>
          <div className={styles.tableTitle}>
            <FontAwesomeIcon icon={faFileAlt} /> لیست سفارشات
          </div>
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
