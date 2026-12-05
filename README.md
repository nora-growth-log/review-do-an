# 🍜 Review quán ăn

App ghi lại quán đã ăn, món nên gọi, giá theo size (tại quán / Grab / ShopeeFood) và so sánh quán ngon mà rẻ.

- Trang tĩnh: chỉ cần `index.html`, deploy thẳng lên Vercel (Framework: Other, không cần build).
- Đăng nhập bằng email/mật khẩu qua Firebase project `nora-apps` (dùng chung tài khoản với My Life Dashboard); dữ liệu nằm ở Firestore `users/{uid}/quan`.
- Luật bảo mật Firestore: xem `firestore.rules` (dán vào Firebase Console → Firestore → Rules).
