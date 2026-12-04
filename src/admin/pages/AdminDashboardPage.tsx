import { Card, Col, Row } from "react-bootstrap";
import { FaSpa, FaListAlt, FaImages } from "react-icons/fa";
import { Link } from "react-router-dom";

function AdminDashboardPage() {
  return (
    <div>
      <p className="text-muted mb-4">مرحباً بك في لوحة إدارة البيوتي سنتر.</p>

      <Row className="g-4">
        <Col md={6} lg={4}>
          <Card
            as={Link}
            to="/admin/services"
            className="border-0 shadow-sm h-100 text-decoration-none text-dark"
            style={{ cursor: "pointer" }}>
            <Card.Body className="d-flex align-items-center gap-3 p-4">
              <FaListAlt size={32} style={{ color: "#c58b91" }} />
              <div>
                <h6 className="mb-1">الخدمات</h6>
                <p className="text-muted mb-0 small">
                  إدارة خدمات البيوتي سنتر
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card
            as={Link}
            to="/admin/images"
            className="border-0 shadow-sm h-100 text-decoration-none text-dark"
            style={{ cursor: "pointer" }}>
            <Card.Body className="d-flex align-items-center gap-3 p-4">
              <FaImages size={32} style={{ color: "#c58b91" }} />
              <div>
                <h6 className="mb-1">الصور</h6>
                <p className="text-muted mb-0 small">إدارة صور الخدمات</p>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={4}>
          <Card
            as={Link}
            to="/admin/settings"
            className="border-0 shadow-sm h-100 text-decoration-none text-dark"
            style={{ cursor: "pointer" }}>
            <Card.Body className="d-flex align-items-center gap-3 p-4">
              <FaSpa size={32} style={{ color: "#c58b91" }} />
              <div>
                <h6 className="mb-1">Beauty Center</h6>
                <p className="text-muted mb-0 small">إعدادات الموقع</p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default AdminDashboardPage;
