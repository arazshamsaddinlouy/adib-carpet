"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import OtherPageLayout from "../../components/other-pages-layout/_layout";
import AdminLayout from "../admin-layout/admin-layout";
import styles from "./admin-users.module.scss";
import { Button, Modal, Popover, Table } from "antd";
import { faEdit, faRemove, faUser } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { getAdmins } from "../services/admin";
import useSWR from "swr";
import { User } from "next-auth";
const content = (
  <div>
    <p>Content</p>
    <p>Content</p>
  </div>
);
const fetcher = (url: string) => fetch(url).then((res) => res.json());
export default function AdminUsers() {
  const [page, setPage] = useState<number>(1);
  const { data, error } = useSWR(
    `${process.env.BASE_API_URL}/user?page=${page}`,
    fetcher
  );
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (page > 1) {
      getAdmins(page).then(({ data }: { data: { data: User[] } }) => {});
    }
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
          <Button className={styles.editBtn} type="primary" onClick={showModal}>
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
          title="ویرایش کاربر"
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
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
        {data && data.data && data.data.length > 0 && (
          <Table
            dataSource={data?.data || []}
            columns={columns}
            className={styles.table}
          />
        )}
      </AdminLayout>
    </OtherPageLayout>
  );
}
