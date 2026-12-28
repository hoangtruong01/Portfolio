import type { ProjectContent } from "../../types";
import fixhome1 from "../../../assets/images/projects/fixhome/fixhome-1.webp";
import fixhome2 from "../../../assets/images/projects/fixhome/fixhome-2.webp";
import fixhome3 from "../../../assets/images/projects/fixhome/fixhome-3.webp";
import fixhome4 from "../../../assets/images/projects/fixhome/fixhome-4.webp";
import fixhomeLogo from "../../../assets/images/logos/fixhome-logo.webp";

export default {
  title: "FixHome",
  theme: "light",
  logo: fixhomeLogo,
  tags: ["ai", "vue", "typescript", "tailwind", "node", "postgresql", "websockets"],
  description:
    "Nền tảng Web và Mobile kết nối chủ nhà với thợ sửa chữa điện lạnh, điện nước và thiết bị gia dụng đã được xác minh. Trợ lý AI nhận diện thiết bị từ ảnh, gợi ý nguyên nhân và dịch vụ phù hợp trước khi khách đặt lịch.",
  live: "https://fixhome.sbs/",
  source: "https://github.com/FixHome-SEP490",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: fixhome1,
        alt: "Trang chủ FixHome",
        caption: "Trang chủ FixHome - Đặt lịch sửa chữa hoặc nhờ AI gợi ý ngay từ màn hình đầu tiên.",
      },
    },
    {
      type: "text",
      props: {
        title: "Bài toán",
        text: "Khi máy lạnh, tủ lạnh hay máy giặt gặp sự cố, chủ nhà thường khó tìm được thợ đáng tin: giá không rõ ràng, chi phí phát sinh thiếu lý do và không có cam kết bảo hành. FixHome đưa toàn bộ quá trình lên một nền tảng: mô tả sự cố, chọn thợ đã xác minh, duyệt báo giá trước khi sửa, theo dõi tiến độ, thanh toán và bảo hành. Đây là đồ án tốt nghiệp tôi thực hiện cùng nhóm tại Đại học FPT, trong đó tôi tập trung vào phần Web và Backend.",
      },
    },
    {
      type: "imageText",
      props: {
        imagePosition: "right",
        src: fixhome2,
        alt: "Trợ lý AI phân tích sự cố của FixHome",
        border: true,
        component: {
          type: "list",
          props: {
            title: "Tính năng chính",
            items: [
              "<strong>Tư vấn sự cố bằng AI:</strong> Khách gửi ảnh hoặc mô tả, AI nhận diện 22 loại thiết bị rồi gợi ý nguyên nhân, dịch vụ và chi phí tham khảo.",
              "<strong>Kết nối thợ đã xác minh:</strong> Gợi ý thợ theo khu vực, tay nghề và lịch làm việc; hồ sơ thợ được duyệt trước khi nhận việc.",
              "<strong>Báo giá minh bạch:</strong> Khách duyệt báo giá và chi phí phát sinh trước khi thợ làm, kèm ảnh trước và sau khi sửa.",
              "<strong>Theo dõi thời gian thực:</strong> Xem thợ đang di chuyển trên bản đồ, nhắn tin và gọi thoại ngay trong ứng dụng.",
            ],
          },
        },
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: fixhome3,
        alt: "Danh mục dịch vụ FixHome",
        caption: "Danh mục dịch vụ - Tra cứu dịch vụ và mức giá trước khi đặt lịch.",
      },
    },
    {
      type: "text",
      props: {
        title: "Kiến trúc kỹ thuật",
        text: "Web dùng Vue 3, TypeScript, Pinia và Tailwind CSS, phục vụ khách hàng, thợ và đội vận hành. Ứng dụng di động dùng React Native (Expo). Backend NestJS với PostgreSQL xử lý nghiệp vụ, phân quyền, chat qua Socket.IO, thanh toán VNPay và chi trả cho thợ qua payOS. Dịch vụ AI do nhóm tự vận hành bằng FastAPI, kết hợp YOLO11s để nhận diện thiết bị và mô hình ngôn ngữ Qwen để tư vấn. Gợi ý của AI chỉ mang tính tham khảo, thợ vẫn kiểm tra thực tế trước khi báo giá.",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: fixhome4,
        alt: "Ứng dụng di động FixHome",
        caption: "Ứng dụng FixHome - Từ tạo yêu cầu đến nghiệm thu trong bốn bước.",
      },
    },
  ],
} as const satisfies ProjectContent;
