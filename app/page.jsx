"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  {
    label: "店内洗护区",
    image:
      "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=1100&q=80",
  },
  {
    label: "店内护理台",
    image:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1100&q=80",
  },
  {
    label: "店内等候区",
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1100&q=80",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const toastTimer = useRef(null);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const showSlide = (index) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setShowToast(true);

    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }

    toastTimer.current = window.setTimeout(() => {
      setShowToast(false);
    }, 2600);
  };

  return (
    <>
      <header className="nav">
        <a href="#top" className="brand" aria-label="泡泡爪宠物洗护店首页">
          <span className="logo">爪</span>
          <span>泡泡爪 Pet Spa</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#services">服务</a>
          <a href="#process">流程</a>
          <a href="#pricing">套餐</a>
          <a href="#booking">预约</a>
        </nav>
        <a className="btn" href="#booking">
          立即预约
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <div className="eyebrow">社区宠物洗护 · 温柔护理 · 透明价格</div>
            <h1>泡泡爪宠物洗护店</h1>
            <p className="hero-copy">
              给毛孩子一次舒服、干净、安心的洗护体验。从基础沐浴到毛发护理、造型修剪，我们用低应激流程照顾每一只小朋友。
            </p>
            <div className="hero-actions">
              <a className="btn" href="#booking">
                预约洗护
              </a>
              <a className="btn secondary" href="#pricing">
                查看套餐
              </a>
            </div>
            <div className="hero-note" aria-label="店铺优势">
              <span>一宠一消毒</span>
              <span>可视化洗护区</span>
              <span>新客基础洗护 8 折</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="宠物洗护场景图片">
            <div className="pet-scene" />
            <div className="floating-card">
              <div className="stat">
                <strong>4.9</strong>
                <span>顾客评分</span>
              </div>
              <div className="stat">
                <strong>25+</strong>
                <span>护理项目</span>
              </div>
              <div className="stat">
                <strong>30min</strong>
                <span>附近接送</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="section-head">
            <h2>洗护、修剪、护理都安排好</h2>
            <p>
              根据宠物体型、毛量、皮肤状态和性格安排护理方案，洗前沟通，洗后反馈。
            </p>
          </div>
          <div className="services">
            <article className="service-card">
              <div className="icon">泡</div>
              <h3>基础洗护</h3>
              <p>温和沐浴、吹干梳毛、耳道清洁、指甲修剪、脚底毛处理。</p>
            </article>
            <article className="service-card">
              <div className="icon">剪</div>
              <h3>精致造型</h3>
              <p>按品种和日常打理习惯定制造型，兼顾可爱和好维护。</p>
            </article>
            <article className="service-card">
              <div className="icon">护</div>
              <h3>毛发护理</h3>
              <p>开结、护毛、蓬松护理、换毛季去浮毛，让毛发更柔顺。</p>
            </article>
            <article className="service-card">
              <div className="icon">接</div>
              <h3>附近接送</h3>
              <p>门店周边预约接送，到店拍照确认，服务结束及时通知。</p>
            </article>
          </div>
        </section>

        <section id="process" className="split">
          <div
            className="shop-carousel"
            aria-label="宠物洗护门店环境"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="shop-slides"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {slides.map((slide) => (
                <div
                  className="shop-slide"
                  key={slide.label}
                  role="img"
                  aria-label={slide.label}
                  style={{ backgroundImage: `url("${slide.image}")` }}
                />
              ))}
            </div>
            <button
              className="carousel-control prev"
              type="button"
              aria-label="上一张"
              onClick={() => showSlide(activeSlide - 1)}
            >
              &lsaquo;
            </button>
            <button
              className="carousel-control next"
              type="button"
              aria-label="下一张"
              onClick={() => showSlide(activeSlide + 1)}
            >
              &rsaquo;
            </button>
            <div className="carousel-dots" aria-label="场景图切换">
              {slides.map((slide, index) => (
                <button
                  className={`carousel-dot${index === activeSlide ? " active" : ""}`}
                  key={slide.label}
                  type="button"
                  aria-label={`第 ${index + 1} 张`}
                  onClick={() => showSlide(index)}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="section-head">
              <h2>低应激洗护流程</h2>
              <p>
                不催、不吓、不强迫。让宠物慢慢适应环境，护理师全程观察状态。
              </p>
            </div>
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div>
                  <strong>洗前评估</strong>
                  <span>检查皮肤、毛结、耳朵和情绪状态，确认护理重点。</span>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div>
                  <strong>温和清洁</strong>
                  <span>使用宠物专用洗护产品，水温和风力都按宠物接受度调整。</span>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div>
                  <strong>细节护理</strong>
                  <span>修甲、清耳、剃脚底毛、梳通毛发，必要时分段休息。</span>
                </div>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <div>
                  <strong>洗后反馈</strong>
                  <span>同步照片和护理建议，方便主人回家继续照顾。</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="section-head">
            <h2>常用套餐</h2>
            <p>
              价格会根据体型、毛量和毛结情况微调，到店前会先确认，不临时乱加价。
            </p>
          </div>
          <div className="pricing">
            <article className="price-card">
              <h3>小型犬基础洗护</h3>
              <div className="price">
                <span>¥</span>
                <strong>68</strong>
                <span>起</span>
              </div>
              <ul>
                <li>沐浴吹干</li>
                <li>清耳剪甲</li>
                <li>脚底毛护理</li>
              </ul>
            </article>
            <article className="price-card">
              <h3>猫咪安心洗护</h3>
              <div className="price">
                <span>¥</span>
                <strong>128</strong>
                <span>起</span>
              </div>
              <ul>
                <li>低噪吹干</li>
                <li>基础清洁</li>
                <li>情绪观察休息</li>
              </ul>
            </article>
            <article className="price-card">
              <h3>精致造型套餐</h3>
              <div className="price">
                <span>¥</span>
                <strong>168</strong>
                <span>起</span>
              </div>
              <ul>
                <li>基础洗护</li>
                <li>造型修剪</li>
                <li>护毛蓬松护理</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="reviews-band">
          <div className="section-head">
            <h2>主人们的真实反馈</h2>
            <p>干净、耐心、沟通清楚，是我们最在意的三件事。</p>
          </div>
          <div className="reviews">
            <article className="review-card">
              <p>
                我家狗子很怕吹风，这次护理师会停下来安抚，回家后香香软软的，状态也很好。
              </p>
              <div className="reviewer">
                <span>布丁妈妈</span>
                <span className="stars">☆☆☆☆☆</span>
              </div>
            </article>
            <article className="review-card">
              <p>
                猫咪第一次在外面洗澡，店里会提前沟通注意事项，还发了洗护过程照片，很放心。
              </p>
              <div className="reviewer">
                <span>雪球爸爸</span>
                <span className="stars">☆☆☆☆☆</span>
              </div>
            </article>
            <article className="review-card">
              <p>
                造型剪得很清爽，脚底毛和指甲处理得细，价格也提前说清楚了。
              </p>
              <div className="reviewer">
                <span>可乐主人</span>
                <span className="stars">☆☆☆☆☆</span>
              </div>
            </article>
          </div>
        </section>

        <section id="booking" className="booking">
          <div>
            <div className="section-head">
              <h2>预约到店</h2>
              <p>
                留下基本信息，我们会尽快确认可预约时间。也欢迎直接到店咨询。
              </p>
            </div>
            <div className="contact-list">
              <div>
                <strong>营业时间：</strong>周一至周日 10:00 - 20:00
              </div>
              <div>
                <strong>门店地址：</strong>江苏省南京市中山北路155号
              </div>
              <div>
                <strong>联系电话：</strong>138-0000-8888
              </div>
              <div>
                <strong>温馨提示：</strong>疫苗期、生病期或严重应激宠物请先告知。
              </div>
            </div>
            <div className="store-map" aria-label="门店地图位置">
              <iframe
                title="江苏省南京市中山北路155号地图"
                src="https://ditu.amap.com/search?query=%E6%B1%9F%E8%8B%8F%E7%9C%81%E5%8D%97%E4%BA%AC%E5%B8%82%E4%B8%AD%E5%B1%B1%E5%8C%97%E8%B7%AF155%E5%8F%B7"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="store-map-footer">
                <span>江苏省南京市中山北路155号</span>
                <a
                  className="map-link"
                  href="https://uri.amap.com/search?keyword=%E6%B1%9F%E8%8B%8F%E7%9C%81%E5%8D%97%E4%BA%AC%E5%B8%82%E4%B8%AD%E5%B1%B1%E5%8C%97%E8%B7%AF155%E5%8F%B7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  打开导航
                </a>
              </div>
            </div>
          </div>

          <form id="bookingForm" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                主人姓名
                <input type="text" name="name" placeholder="例如：王女士" required />
              </label>
              <label>
                联系电话
                <input type="tel" name="phone" placeholder="请输入手机号" required />
              </label>
            </div>
            <div className="form-row">
              <label>
                宠物类型
                <select name="pet" required defaultValue="">
                  <option value="">请选择</option>
                  <option>小型犬</option>
                  <option>中大型犬</option>
                  <option>猫咪</option>
                  <option>其他宠物</option>
                </select>
              </label>
              <label>
                预约服务
                <select name="service" required defaultValue="">
                  <option value="">请选择</option>
                  <option>基础洗护</option>
                  <option>精致造型</option>
                  <option>毛发护理</option>
                  <option>附近接送</option>
                </select>
              </label>
            </div>
            <label>
              备注
              <textarea
                name="message"
                placeholder="宠物年龄、体重、性格或特殊情况"
              />
            </label>
            <button className="btn" type="submit">
              提交预约
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>泡泡爪 Pet Spa</strong> · 让每一次洗护都更安心
        </div>
        <div>© 2026 泡泡爪宠物洗护店</div>
      </footer>

      <div
        className={`toast${showToast ? " show" : ""}`}
        id="toast"
        role="status"
        aria-live="polite"
      >
        预约信息已收到，我们会尽快联系你。
      </div>
    </>
  );
}
