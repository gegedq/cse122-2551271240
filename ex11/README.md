# Bài 11: Thư viện ảnh danh thắng Việt Nam ($(System.Collections.Hashtable.id))

## Mô tả
Bài thực hành số 11 môn **Lập trình Web (CSE122)** — xây dựng giao diện **Thư viện ảnh danh thắng Việt Nam** theo chuẩn HTML5 ngữ nghĩa, CSS3 hiện đại và khả năng tiếp cận (Accessibility).

## Kỹ thuật sử dụng
- Thẻ figure/figcaption, CSS Grid 3x2 (2 cột tablet, 1 cột mobile), object-fit: cover, đủ width/height & alt

## Cấu trúc thư mục
```text
ex11/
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
- Link xem trực tiếp: [https://gegedq.github.io/cse122-2551271240/ex11/](https://gegedq.github.io/cse122-2551271240/ex11/)