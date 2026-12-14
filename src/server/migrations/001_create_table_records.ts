import { defineMigration, logger, migrator } from '@sidekick-coder/zenith-kit/server'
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
        .addColumn('email', 'varchar(255)', col => col.notNull())
        .addColumn('password', 'text', col => col.notNull())
        .addColumn('created_at', 'timestamp', col => col.notNull())
        .addColumn('updated_at', 'timestamp', col => col.notNull())
        .addColumn('deleted_at', 'timestamp')
        .addUniqueConstraint('users_username_deleted_at_unique', ['username', 'deleted_at'])
        .addUniqueConstraint('users_email_deleted_at_unique', ['email', 'deleted_at'])
        .execute()
}

async function renameLegacyTable(db: Kysely<any>, target: string) {
    await db.schema.alterTable(target === table ? legacyTable : table)
        .renameTo(target)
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
