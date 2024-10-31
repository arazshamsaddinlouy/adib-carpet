"use client";

import { Col, Container, Row } from "react-bootstrap";
import styles from "./main-header.module.scss";
import person from "../../assets/images/person.png";
import Image from "next/image";
import { SubmitHandler, useForm } from "react-hook-form";
import { Order } from "@prisma/client";
import { v4 as uuidv4 } from "uuid";
import { submitOrder } from "@/app/(pages)/admin/services/order";
import { showToast } from "react-next-toast";
import { Button } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { useState } from "react";
export default function MainHeader() {
  const { register, handleSubmit, getValues, formState, setValue } =
    useForm<Order>({
      mode: "onChange",
    });
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);
  const onSubmit: SubmitHandler<Order> = (data) => {
    const formValues = getValues();
    setSubmitLoading(true);
    const order: Order = {
      id: uuidv4(),
      name: formValues.name,
      family: formValues.family,
      contact: formValues.contact,
      address: formValues.address,
      description: formValues.description,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    submitOrder(order)
      .then((data) => {
        showToast.success("سفارش شما با موفقیت ثبت شد.");
        setValue("name", "");
        setValue("family", "");
        setValue("address", "");
        setValue("contact", "");
        setValue("description", "");
        setSubmitLoading(false);
      })
      .catch((e) => {
        setSubmitLoading(false);
        showToast.error(
          e?.response?.data?.errors
            ? e?.response?.data?.errors[0]
            : e.response.data.message
        );
      });
  };
  return (
    <div className={styles.mainHeader}>
      <div className={styles.circleOne}></div>
      <div className={styles.circleTwo}></div>
      <div className={styles.circleThree}></div>
      <Container>
        <Row className={styles.rowHeaderReverse}>
          <Col xs={12} lg={6}>
            <div className={styles.webTitle}>
              <div className={styles.personInfo}>
                <Image src={person} alt={"قالی شویی روژین"} height={600} />
              </div>
              <span className={styles.webTitleInfo}>
                قالی های خود را در اسرع وقت شستشو دهید!
              </span>
              <h1 className={styles.webTitleHeader}>
                شرکت قالی شویی
                <br />
                <span>روژین</span> با ۲۰ سال سابقه
              </h1>
              <h2 className={styles.moreInfo}>
                شرکت قالی شویی روژین با بیش از ۲۰ سال سابقه در زمینه قالیشویی و
                بیش از ۱۰۰ هزار پروژه موفق آماده خدمت رسانی به شما مشتریان عزیز
                میباشد. با پر کردن فرم روبرو میتوانید متخصصان ما را در اسرع وقت
                آگاه و منتظر تماس پشتیبانی باشید.
              </h2>
            </div>
          </Col>
          <Col xs={12} lg={6}>
            <div className={styles.formContainer}>
              <div className={styles.appointmentTitle}>تماس</div>
              <div className={styles.appointmentSubTitle}>
                با متخصصان قالی شویی
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.formFieldRow}>
                  <input
                    placeholder="نام"
                    {...register("name", {
                      required: "نام اجباری است",
                      minLength: {
                        value: 3,
                        message: "حداقل طول نام ۳ کاراکتر است",
                      },
                      maxLength: {
                        value: 60,
                        message: "حداکثر طول نام ۶۰ کاراکتر است",
                      },
                      pattern: {
                        value: /^[\u0600-\u06FF\s]{3,60}$/i,
                        message: "نام فقط باید حروف فارسی باشد",
                      },
                    })}
                  />
                  {formState.errors.name?.message && (
                    <span className={styles.error}>
                      {formState.errors.name?.message}
                    </span>
                  )}
                </div>

                <div className={styles.formFieldRow}>
                  <input
                    placeholder="نام خانوادگی"
                    {...register("family", {
                      required: "نام خانوادگی اجباری است",
                      minLength: {
                        value: 3,
                        message: "حداقل طول نام خانوادگی ۳ کاراکتر است",
                      },
                      maxLength: {
                        value: 60,
                        message: "حداکثر طول نام خانوادگی ۶۰ کاراکتر است",
                      },
                      pattern: {
                        value: /^[\u0600-\u06FF\s]{3,60}$/i,
                        message: "نام خانوادگی فقط باید حروف فارسی باشد",
                      },
                    })}
                  />
                  {formState.errors.family?.message && (
                    <span className={styles.error}>
                      {formState.errors.family?.message}
                    </span>
                  )}
                </div>

                <div className={styles.formFieldRow}>
                  <input
                    placeholder="شماره تماس"
                    {...register("contact", {
                      required: "شماره تماس اجباری است",
                      minLength: {
                        value: 3,
                        message: "حداقل طول شماره تماس ۳ کاراکتر است",
                      },
                      maxLength: {
                        value: 13,
                        message: "حداکثر طول شماره تماس ۱۳ کاراکتر است",
                      },
                      pattern: {
                        value: /^[0-9\s]{3,13}$/i,
                        message: "شماره تماس فقط باید شامل عدد باشد",
                      },
                    })}
                  />
                  {formState.errors.contact?.message && (
                    <span className={styles.error}>
                      {formState.errors.contact?.message}
                    </span>
                  )}
                </div>

                <div className={styles.formFieldRow}>
                  <input
                    placeholder="آدرس"
                    {...register("address", {
                      required: "آدرس اجباری است",
                      minLength: {
                        value: 3,
                        message: "حداقل طول آدرس ۳ کاراکتر است",
                      },
                      maxLength: {
                        value: 100,
                        message: "حداکثر طول آدرس ۱۰۰ کاراکتر است",
                      },
                      pattern: {
                        value: /^[\u0600-\u06FF-،\s]{3,100}$/i,
                        message: "آدرس صحیح نمیباشد",
                      },
                    })}
                  />
                  {formState.errors.address?.message && (
                    <span className={styles.error}>
                      {formState.errors.address?.message}
                    </span>
                  )}
                </div>

                <div className={styles.formFieldRow}>
                  <textarea
                    placeholder="توضیحات"
                    {...register("description", {
                      maxLength: {
                        value: 300,
                        message: "حداکثر طول توضیحات ۳۰۰ کاراکتر است",
                      },
                      pattern: {
                        value: /^[\u0600-\u06FFa-zA-Z0-9\s]{0,300}$/i,
                        message: "توضیحات صحیح نمیباشد",
                      },
                    })}
                  ></textarea>
                  {formState.errors.description?.message && (
                    <span className={styles.error}>
                      {formState.errors.description?.message}
                    </span>
                  )}
                </div>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  loading={submitLoading}
                  icon={<SendOutlined />}
                  disabled={
                    !formState.isDirty || !formState.isValid || submitLoading
                  }
                >
                  ثبت سفارش
                </Button>
              </form>
            </div>
          </Col>
        </Row>
      </Container>
      <div className={styles.headerBuildingItem}></div>
    </div>
  );
}
