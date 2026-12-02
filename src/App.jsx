
import { useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("restaurants");

  return (
    <div className="app">
      <header className="header">
        <h1>Review Đồ Ăn</h1>
        <p>Lưu lại những quán ăn và món ngon bạn đã trải nghiệm.</p>
      </header>

      <nav className="navigation">
        <button onClick={() => setActiveTab("restaurants")}>
          Quán ăn
        </button>
        <button onClick={() => setActiveTab("dishes")}>
          Món ăn
        </button>
        <button onClick={() => setActiveTab("favorites")}>
          Yêu thích
        </button>
      </nav>

      <main className="content">
        {activeTab === "restaurants" && (
          <section>
            <h2>Danh sách quán ăn</h2>
            <p>Lưu trữ và đánh giá những quán ăn bạn đã ghé thăm.</p>
          </section>
        )}

        {activeTab === "dishes" && (
          <section>
            <h2>Danh sách món ăn</h2>
            <p>Ghi lại những món ăn bạn đã thưởng thức.</p>
          </section>
        )}

        {activeTab === "favorites" && (
          <section>
            <h2>Món ăn yêu thích</h2>
            <p>Theo dõi và khám phá những món ăn ngon nhất.</p>
          </section>
        )}
      </main>
    </div>
  );
}
