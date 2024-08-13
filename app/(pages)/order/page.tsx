"use client";

import { Col, Container, Row } from "react-bootstrap";
import styles from "./order.module.scss";
import OtherPageLayout from "../../components/other-pages-layout/_layout";
import Header from "../../components/header/header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { SubmitHandler, useForm } from "react-hook-form";
import { Order } from "@prisma/client";
import { submitOrder } from "../admin/services/order";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { showToast } from "react-next-toast";
import { Button } from "antd";
import { SendOutlined } from "@ant-design/icons";

export default function QuickOrder() {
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
    <OtherPageLayout>
      <Container>
        <Header headerTitle="سفارش آنلاین" />
        <Row>
          <Col xs={6}>
            <div className={styles.listOfOrder}>
              <b>نحوه سفارش قالیشویی</b>
              <ul>
                <li>آنلاین فرم فوق را تکمیل نمایید.</li>
                <li>
                  در کمترین زمان ممکن از واحد IT با شما تماس گرفته می شود. از
                </li>
                <li>
                  نزدیکترین شعبه برای شما سرویس اعزام شده و سرویسکار خدمت شما می
                  رسد.
                </li>
                <li>
                  پس از توافق فرشها به کارخانه اعزام می شود. خدمات در محل ( بسته
                  به نوع سفارش قالی شویی یا شستشوی مبل ) انجام می شود.
                </li>
              </ul>
            </div>
            <div className={styles.extraInfo}>
              <b>سفارش آنلاین کارخانه قالیشویی ادیب</b>
              <div className={styles.moreInfoOrder}>
                کافی است هر زمانی از ۲۴ ساعت روز که نیاز به خدماتی نظیر قالیشویی
                و شستشوی مبل در منزل داشتید، فرم بالا را کامل بفرمایید. خدمات
                آنلاین قالیشویی ادیب در تهران و حومه، کرج و حومه و تبریز انجام
                می شود و همچنین شایان ذکر است که با پر کردن فرم بالا ۲۰ % تخفیف
                می گیرید. تماس همکاران ما در اولین فرصت و اعزام سرویسکار به محل
                شما در کوتاه ترین زمان ممکن انجام می شود. تحویل فرش های ماشینی ۲
                روز کاری و تحویل فرش های دستبافت ۷ الی ۱۰ روز کاری زمان می برد.
                اگر از خدمات شستشوی فرش و مبل در محل استفاده کنید، بین بازه
                زمانی ۹ صبح الی ۱۶ عصر، سرویسکار در محل شما حاضر می شود. تمام
                خدمات کارخانه قالیشویی ادیب شامل گارانتی و ضمانت نامه می باشد.
              </div>
            </div>
            <div className={styles.contactPhoneNumber}>
              <FontAwesomeIcon icon={faPhone} />
              <div>شماره تلفن سفارش: ۰۲۱-۲۲۳۳۱</div>
            </div>
          </Col>
          <Col xs={6}>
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
    </OtherPageLayout>
  );
}
