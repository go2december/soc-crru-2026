import { Pool } from 'pg';
import * as dotenv from 'dotenv';
dotenv.config();

async function runAwardsMigration() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set');
  }

  const pool = new Pool({ connectionString });
  const client = await pool.connect();

  try {
    console.log('Starting Awards & Honors migration...');

    // 1. Create Enums if not exist
    await client.query(`
      DO $$ BEGIN
        CREATE TYPE "award_category" AS ENUM ('WORK', 'STAFF', 'STUDENT');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;

      DO $$ BEGIN
        CREATE TYPE "award_level" AS ENUM ('INTERNATIONAL', 'NATIONAL', 'REGIONAL', 'UNIVERSITY', 'FACULTY');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;

      DO $$ BEGIN
        CREATE TYPE "award_recipient_type" AS ENUM ('RECIPIENT', 'ADVISOR');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `);

    // 2. Create awards & award_recipients tables
    await client.query(`
      CREATE TABLE IF NOT EXISTS "awards" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "title" varchar(500) NOT NULL,
        "category" "award_category" NOT NULL,
        "award_year" integer NOT NULL,
        "award_level" "award_level" DEFAULT 'NATIONAL' NOT NULL,
        "issuing_organization" varchar(255),
        "award_date" timestamp,
        "department_id" integer REFERENCES "departments"("id") ON DELETE SET NULL,
        "description" text,
        "cover_image" text,
        "gallery_images" jsonb DEFAULT '[]'::jsonb,
        "attachment_url" text,
        "external_url" text,
        "is_featured" boolean DEFAULT false NOT NULL,
        "is_published" boolean DEFAULT true NOT NULL,
        "display_order" integer DEFAULT 0 NOT NULL,
        "created_at" timestamp DEFAULT now() NOT NULL,
        "updated_at" timestamp DEFAULT now() NOT NULL
      );

      CREATE INDEX IF NOT EXISTS "awards_category_idx" ON "awards"("category");
      CREATE INDEX IF NOT EXISTS "awards_year_idx" ON "awards"("award_year");
      CREATE INDEX IF NOT EXISTS "awards_level_idx" ON "awards"("award_level");
      CREATE INDEX IF NOT EXISTS "awards_is_published_idx" ON "awards"("is_published");
      CREATE INDEX IF NOT EXISTS "awards_is_featured_idx" ON "awards"("is_featured");

      CREATE TABLE IF NOT EXISTS "award_recipients" (
        "id" serial PRIMARY KEY,
        "award_id" uuid NOT NULL REFERENCES "awards"("id") ON DELETE CASCADE,
        "recipient_type" "award_recipient_type" DEFAULT 'RECIPIENT' NOT NULL,
        "staff_id" uuid REFERENCES "staff_profiles"("id") ON DELETE SET NULL,
        "recipient_name" varchar(255),
        "role" varchar(150),
        "sort_order" integer DEFAULT 0 NOT NULL
      );

      CREATE INDEX IF NOT EXISTS "award_recipients_award_id_idx" ON "award_recipients"("award_id");
      CREATE INDEX IF NOT EXISTS "award_recipients_staff_id_idx" ON "award_recipients"("staff_id");
    `);

    // 3. Register System Module & Default Permissions
    await client.query(`
      INSERT INTO "system_modules" ("key", "name_th", "description", "category", "route_path", "is_workflow_required", "is_core")
      VALUES ('awards', 'เชิดชูเกียรติและผลงานดีเด่น', 'จัดการข้อมูลผลงานดีเด่น บุคลากรดีเด่น และนักศึกษาดีเด่น', 'Content', '/admin/awards', false, true)
      ON CONFLICT ("key") DO NOTHING;

      INSERT INTO "role_permissions" ("role", "module_key", "can_create", "can_read", "can_update", "can_delete", "can_approve", "scope_type")
      SELECT r.role::"user_role", 'awards', r.can_create, r.can_read, r.can_update, r.can_delete, r.can_approve, 'GLOBAL'
      FROM (
        VALUES
          ('ADMIN', true, true, true, true, true),
          ('EDITOR', true, true, true, true, true),
          ('STAFF', true, true, true, true, false),
          ('GUEST', false, false, false, false, false)
      ) AS r(role, can_create, can_read, can_update, can_delete, can_approve)
      WHERE NOT EXISTS (
        SELECT 1 FROM "role_permissions" rp
        WHERE rp."role" = r.role::"user_role" AND rp."module_key" = 'awards'
      );

      UPDATE "role_permissions"
      SET "can_create" = true,
          "can_read" = true,
          "can_update" = true,
          "can_delete" = true
      WHERE "module_key" = 'awards'
        AND "role" IN ('ADMIN'::"user_role", 'STAFF'::"user_role");
    `);

    console.log('Awards & Honors migration completed successfully!');
  } finally {
    client.release();
    await pool.end();
  }
}

runAwardsMigration().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
