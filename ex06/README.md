# Bài 6: Bảng Các món ngon Hà Nội ($(System.Collections.Hashtable.id))

## Mô tả
Bài thực hành số 6 môn **Lập trình Web (CSE122)** — xây dựng giao diện **Bảng Các món ngon Hà Nội** theo chuẩn HTML5 ngữ nghĩa, CSS3 hiện đại và khả năng tiếp cận (Accessibility).

## Kỹ thuật sử dụng
- Bảng HTML5 chuẩn accessibility (caption, scope=col), xen kẽ màu hàng :nth-child, biến :root, responsive

## Cấu trúc thư mục
```text
ex06/
├── index.html
├── README.md
├── css/style.css
└── images/
```

## Kiểm thử & Xác minh
| Hạng mục | Kết quả mong đợi |
| :--- | :--- |
| Desktop (1280px) | Bố cục cân đối, hiển thị đầy đủ hình ảnh và màu sắc đúng đặc tả |
| Mobile (375px) | Tự co giãn 1 cột qua @media, không phát sinh thanh cuộn ngang |
| Accessibility | Đủ thẻ ngữ nghĩa, thứ tự heading chuẩn, width/height & lt ảnh |

## Demo trực tuyến (GitHub Pages)
- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex06/](https://gegedq.github.io/cse122-2551271240/ex06/)