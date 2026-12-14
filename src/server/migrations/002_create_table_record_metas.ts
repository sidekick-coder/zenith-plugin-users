import { defineMigration, logger, migrator } from '@sidekick-coder/zenith-kit/server'
import type { Kysely } from 'kysely'

const table = 'users__record_metas'
const legacyTable = 'user_metas'
const legacyMigration = '2025_07_13_14_02_create_table_user_metas'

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
        .addColumn('user_id', 'integer', col => col.notNull()
            .references('users__records.id')
            .onDelete('cascade')
        )
        .addColumn('name', 'text', col => col.notNull())
        .addColumn('value', 'text')
        .addTimestampColumns()
        .addSoftDeleteColumn()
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
            logger.warn(`legacy user metas migration detected, renaming table ${legacyTable} to ${table}`)
            await renameLegacyTable(db, table)
            return
        }

        await createTable(db)
    },
    async down(db) {
        if (await hasLegacyMigration()) {
            logger.warn(`legacy user metas migration detected, restoring table name to ${legacyTable}`)
            await renameLegacyTable(db, legacyTable)
            return
        }

        await db.schema.dropTable(table)
            .ifExists()
            .execute()
    },
})
