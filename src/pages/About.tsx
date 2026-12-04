function About() {
  return (
    <main>
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8"
                alt="Beauty Center"
                className="img-fluid rounded-4 shadow"
              />
            </div>

            <div className="col-lg-6">
              <span className="badge rounded-pill mb-3 p-2">من نحن</span>

              <h1 className="fw-bold mb-4">جمالك يستحق أفضل عناية</h1>

              <p className="text-muted lh-lg">
                نهتم بتقديم خدمات العناية بالجمال والبشرة والشعر من خلال فريق
                متخصص، ونسعى لتوفير تجربة مريحة ومميزة لكل عميلة.
              </p>

              <p className="text-muted lh-lg">
                هدفنا هو مساعدتك على الشعور بالثقة والجمال، من خلال خدمات متنوعة
                واهتمام بأدق التفاصيل.
              </p>

              <a href="/contact" className="btn btn-book mt-3">
                تواصلي معنا
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
