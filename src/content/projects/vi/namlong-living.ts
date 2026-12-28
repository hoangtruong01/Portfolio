import type { ProjectContent } from "../../types";
import namlong1 from "../../../assets/images/projects/namlong-living/namlong-living-1.webp";
import namlong2 from "../../../assets/images/projects/namlong-living/namlong-living-2.webp";
import namlong3 from "../../../assets/images/projects/namlong-living/namlong-living-3.webp";
import namlong4 from "../../../assets/images/projects/namlong-living/namlong-living-4.webp";
import namlongLogo from "../../../assets/images/logos/namlong-living-logo.webp";

export default {
  title: "Nam Long Living",
  theme: "light",
  logo: namlongLogo,
  tags: ["next", "sap", "ts24"],
  description:
    "Nền tảng App và Web dành cho cư dân và ban quản lý tại các khu đô thị Nam Long: đóng phí, gửi yêu cầu sửa chữa, đặt tiện ích và vận hành dự án trên cùng một hệ thống, tích hợp SAP và TS24 cho phần phí, hóa đơn và thanh toán.",
  live: "https://living.namlongvn.com/",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: namlong1,
        alt: "Trang chủ Nam Long Living",
        caption: "Cổng web Nam Long Living - Mua, bán, thuê và ký gửi bất động sản trên một nền tảng.",
      },
    },
    {
      type: "text",
      props: {
        title: "Tổng quan",
        text: "Ở một khu đô thị, cư dân cần một nơi để nhận thông báo, đóng phí và báo sự cố, còn ban quản lý cần theo dõi toàn bộ yêu cầu và số liệu của dự án. Nam Long Living kết nối hai phía: cư dân dùng ứng dụng di động, ban quản lý làm việc trên web quản trị. Cổng web công khai phục vụ thêm nhu cầu mua, bán, thuê, ký gửi và chương trình thành viên Nam Long Club.",
      },
    },
    {
      type: "imageText",
      props: {
        imagePosition: "right",
        src: namlong2,
        alt: "Màn hình tổng quan dự án trên web quản trị Nam Long Living",
        border: true,
        component: {
          type: "list",
          props: {
            title: "Web cho ban quản lý",
            items: [
              "<strong>Tổng quan dự án:</strong> Biểu đồ cư dân, căn hộ, nhân sự và yêu cầu công việc theo kỳ, có thể tải báo cáo.",
              "<strong>Tương tác cư dân:</strong> Quản lý cư dân, yêu cầu sửa chữa, phản hồi, khiếu nại và khách thăm.",
              "<strong>Tiện ích và phí:</strong> Đặt chỗ tiện ích, phí và thanh toán, dịch vụ có phí, bãi đỗ xe và biểu mẫu điện tử.",
              "<strong>Kỹ thuật và tài sản:</strong> Lập và theo dõi lịch bảo trì của dự án.",
            ],
          },
        },
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: namlong3,
        alt: "Bốn màn hình ứng dụng cư dân Nam Long Living",
        caption: "Ứng dụng cư dân - Tiện ích, đặt chỗ và phí dịch vụ trên điện thoại.",
      },
    },
    {
      type: "text",
      props: {
        title: "Ứng dụng cư dân & Tích hợp",
        text: "Trên ứng dụng, cư dân xem tin tức khu đô thị, theo dõi các khoản phí, gửi yêu cầu kèm hình ảnh, đặt tiện ích và đặt cọc, đăng ký khách thăm, tra cứu sổ tay cư dân. Hệ thống tích hợp với SAP và TS24 để xử lý các nghiệp vụ liên quan đến phí: xuất, nhập hóa đơn và thanh toán.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: namlong4,
        alt: "Trang Nam Long Club",
        caption: "Nam Long Club - Hạng thành viên và đặc quyền dành cho khách hàng.",
      },
    },
  ],
} as const satisfies ProjectContent;
