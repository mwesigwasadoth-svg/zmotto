CREATE DATABASE zmotto;
\connect zmotto

CREATE TABLE IF NOT EXISTS users (
    id              SERIAL PRIMARY KEY,
    full_name       VARCHAR(120) NOT NULL,
    email           VARCHAR(160) UNIQUE NOT NULL,
    phone           VARCHAR(20)  UNIQUE,
    password_hash   TEXT         NOT NULL,
    role            VARCHAR(20)  NOT NULL DEFAULT 'explorer',
    is_active       BOOLEAN      DEFAULT TRUE,
    is_verified     BOOLEAN      DEFAULT FALSE,
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW(),
    CONSTRAINT chk_role CHECK (role IN ('super_admin','admin','explorer'))
);

CREATE TABLE IF NOT EXISTS otp_codes (
    id              SERIAL PRIMARY KEY,
    phone           VARCHAR(20) NOT NULL,
    code            VARCHAR(6)  NOT NULL,
    expires_at      TIMESTAMPTZ NOT NULL,
    used            BOOLEAN     DEFAULT FALSE,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_otp_phone ON otp_codes(phone);

CREATE TABLE IF NOT EXISTS materials (
    id              SERIAL PRIMARY KEY,
    title           VARCHAR(200) NOT NULL,
    description     TEXT,
    category        VARCHAR(20)  NOT NULL,
    course_code     VARCHAR(50),
    year            INTEGER,
    file_path       TEXT         NOT NULL,
    file_name       TEXT         NOT NULL,
    file_size       BIGINT,
    mime_type       VARCHAR(100),
    uploaded_by     INTEGER REFERENCES users(id) ON DELETE SET NULL,
    status          VARCHAR(20)  NOT NULL DEFAULT 'pending',
    approved_by     INTEGER REFERENCES users(id) ON DELETE SET NULL,
    approved_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW(),
    CONSTRAINT chk_category CHECK (category IN ('past_paper','slide','ue_solved')),
    CONSTRAINT chk_status   CHECK (status IN ('pending','approved','rejected'))
);

CREATE INDEX IF NOT EXISTS idx_materials_status ON materials(status);
CREATE INDEX IF NOT EXISTS idx_materials_category ON materials(category);
CREATE INDEX IF NOT EXISTS idx_materials_course ON materials(course_code);

INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified)
VALUES
('Super Admin', 'superadmin@zmotto.test', '255747023209', '$2y$10$e0NRz0Zk9XjYx0Q8nW8vIeY8c1z6b1F8l1X2q3v4b5n6m7k8j9h0i', 'super_admin', TRUE, TRUE),
('Admin User', 'admin@zmotto.test', '255747023210', '$2y$10$e0NRz0Zk9XjYx0Q8nW8vIeY8c1z6b1F8l1X2q3v4b5n6m7k8j9h0i', 'admin', TRUE, TRUE),
('Explorer User', 'explorer@zmotto.test', '255747023211', '$2y$10$e0NRz0Zk9XjYx0Q8nW8vIeY8c1z6b1F8l1X2q3v4b5n6m7k8j9h0i', 'explorer', TRUE, TRUE)
ON CONFLICT (email) DO NOTHING;
CREATE TABLE IF NOT EXISTS announcements (
    id          SERIAL PRIMARY KEY,
    title       VARCHAR(200) NOT NULL,
    message     TEXT NOT NULL,
    created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);
