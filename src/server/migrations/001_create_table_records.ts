import { defineMigration, logger, migrator } from '@sidekick-coder/zenith-kit/server'
import { sql  } from 'kysely'
import type { Kysely } from 'kysely'

const table = 'users__records'
const legacyTable = 'users'
const legacyMigration = '2025_07_13_14_01_create_table_users'

async function hasLegacyMigration() {
    const migrations = await migrator.list()

    return migrations.some(migration => (
        migration.name === legacyMigration && migration.status === 'executed'
    ))
}

async function createTable(db: Kysely<any>) {
    await db.schema.createTable(table)
        .ifNotExists()
        .addIdColumn()
        .addColumn('name', 'varchar(255)')
        .addColumn('username', 'varchar(255)', col => col.notNull())
        .addColumn('email', 'varchar(255)')
        .addColumn('password', 'text', col => col.notNull())
        .addColumn('created_at', 'timestamp', col => col.notNull())
        .addColumn('updated_at', 'timestamp', col => col.notNull())
        .addColumn('deleted_at', 'timestamp')
        .execute()

    await db.schema.createIndex('users_username_index')
        .on(table)
        .column('username')
        .unique()
        .where(sql.ref('deleted_at'), 'is', null)
        .execute()

    await db.schema.createIndex('users_email_index')
        .on(table)
        .column('email')
        .unique()
        .where(sql.ref('deleted_at'), 'is', null)
        .execute()
}

async function renameLegacyTable(db: Kysely<any>, target: string) {
    await db.schema.alterTable(target === table ? legacyTable : table)
        .renameTo(target)
        .execute()

    // make email nullable 
    await db.schema.alterTable(target)
        .alterColumn('email', col => col.dropNotNull())
        .execute()
}

export default defineMigration({
    async up(db) {
        if (await hasLegacyMigration()) {
            logger.warn(`legacy users migration detected, renaming table ${legacyTable} to ${table}`)
            await renameLegacyTable(db, table)
            return
        }

        await createTable(db)
    },
    async down(db) {
        if (await hasLegacyMigration()) {
            logger.warn(`legacy users migration detected, restoring table name to ${legacyTable}`)
            await renameLegacyTable(db, legacyTable)
            return
        }

        await db.schema.dropTable(table)
            .ifExists()
            .execute()
    },
})
