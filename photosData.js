/*
 * DỮ LIỆU TRANG ẢNH KỶ NIỆM 60 NĂM THPT CHÍ LINH
 * ------------------------------------------------
 * Đây là file DUY NHẤT cần sửa khi thêm/bớt ảnh.
 *
 * - Thêm ảnh: chép file ảnh vào thư mục public/photos/<khóa>/
 *   rồi thêm một dòng { src: "...", caption: "" } vào đúng khóa.
 * - Chú thích: điền vào caption (để trống "" thì không hiển thị).
 * - Thêm khóa mới (Khóa 5...): chép nguyên một khối { id, label, ... }
 *   và đổi tên. Nút chọn khóa sẽ tự xuất hiện.
 */

window.SITE_INFO = {
  title: "KỶ NIỆM 60 NĂM THÀNH LẬP",
  schoolName: "TRƯỜNG THPT CHÍ LINH",
  years: "1966 – 2026",
  greeting:
    "Trân trọng kính gửi các thế hệ thầy cô giáo và cựu học sinh nhà trường. " +
    "Xin mời quý vị cùng xem lại những khoảnh khắc đáng nhớ trong hành trình 60 năm.",
  logo: "public/logo-60-nam.jpg",
};

window.KHOA_LIST = [
  {
    id: "khoa-3",
    label: "Khóa 3",
    years: "", // Ví dụ: "1968 – 1971" (để trống thì không hiển thị)
    photos: [
      { src: "public/photos/khoa-3/IMG_9432.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9433.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9434.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9435.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9436.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9437.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9438.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9439.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9440.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9441.JPG", caption: "" },
      { src: "public/photos/khoa-3/IMG_9442.JPG", caption: "" },
    ],
  },
  {
    id: "khoa-4",
    label: "Khóa 4",
    years: "",
    photos: [
      { src: "public/photos/khoa-4/IMG_9416.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9417.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9418.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9419.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9420.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9421.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9422.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9423.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9424.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9425.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9426.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9427.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9428.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9429.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9430.JPG", caption: "" },
      { src: "public/photos/khoa-4/IMG_9431.JPG", caption: "" },
    ],
  },
];
