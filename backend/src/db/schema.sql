CREATE TABLE IF NOT EXISTS members (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    gender VARCHAR(10) NOT NULL
        CHECK (gender IN ('male', 'female'))
);

CREATE TABLE IF NOT EXISTS groups (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    detail VARCHAR(200),
    total NUMERIC(12, 2) NOT NULL
        CHECK (total >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    group_id INTEGER
        REFERENCES groups(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS expenses_members (
    expense_id INTEGER NOT NULL
        REFERENCES expenses(id)
        ON DELETE CASCADE,
    member_id INTEGER NOT NULL
        REFERENCES members(id)
        ON DELETE CASCADE,
    PRIMARY KEY (expense_id, member_id)
);

CREATE TABLE IF NOT EXISTS groups_members (
    group_id INTEGER NOT NULL
        REFERENCES groups(id)
        ON DELETE CASCADE,
    member_id INTEGER NOT NULL
        REFERENCES members(id)
        ON DELETE CASCADE,
    PRIMARY KEY (group_id, member_id)
);

    -- Update groups table
    ALTER TABLE groups
    ADD COLUMN purpose TEXT;