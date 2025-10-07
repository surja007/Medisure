#!/bin/bash

# MediShare Database Manager
# Provides common database operations

DB_NAME="medishare"
SCRIPTS_DIR="scripts"

show_help() {
    echo "MediShare Database Manager"
    echo ""
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  init      Initialize database with collections and sample data"
    echo "  verify    Verify database setup and show statistics"
    echo "  reset     Reset database (drop all collections and recreate)"
    echo "  backup    Create database backup"
    echo "  restore   Restore database from backup"
    echo "  status    Show MongoDB service status"
    echo "  start     Start MongoDB service"
    echo "  stop      Stop MongoDB service"
    echo "  help      Show this help message"
    echo ""
}

check_mongodb() {
    if ! command -v mongosh &> /dev/null; then
        echo "❌ mongosh is not installed. Please install MongoDB shell."
        exit 1
    fi

    if ! pgrep -x "mongod" > /dev/null; then
        echo "❌ MongoDB is not running. Starting MongoDB..."
        sudo systemctl start mongod
        sleep 2
        if ! pgrep -x "mongod" > /dev/null; then
            echo "❌ Failed to start MongoDB. Please check your installation."
            exit 1
        fi
    fi
    echo "✅ MongoDB is running"
}

init_database() {
    echo "🚀 Initializing MediShare database..."
    check_mongodb
    mongosh $DB_NAME $SCRIPTS_DIR/setup-database.js
    echo "✅ Database initialization completed!"
}

verify_database() {
    echo "🔍 Verifying database setup..."
    check_mongodb
    mongosh $DB_NAME $SCRIPTS_DIR/verify-db.js
}

reset_database() {
    echo "⚠️  WARNING: This will delete all data in the database!"
    read -p "Are you sure you want to reset the database? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "🗑️ Resetting database..."
        check_mongodb
        mongosh $DB_NAME --eval "db.dropDatabase()"
        init_database
    else
        echo "❌ Database reset cancelled"
    fi
}

backup_database() {
    BACKUP_DIR="backups"
    TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
    BACKUP_FILE="$BACKUP_DIR/medishare_backup_$TIMESTAMP"
    
    echo "💾 Creating database backup..."
    check_mongodb
    
    mkdir -p $BACKUP_DIR
    mongodump --db $DB_NAME --out $BACKUP_FILE
    
    if [ $? -eq 0 ]; then
        echo "✅ Backup created: $BACKUP_FILE"
    else
        echo "❌ Backup failed"
        exit 1
    fi
}

restore_database() {
    BACKUP_DIR="backups"
    
    if [ -z "$2" ]; then
        echo "Available backups:"
        ls -la $BACKUP_DIR/ 2>/dev/null || echo "No backups found"
        echo ""
        echo "Usage: $0 restore <backup_folder_name>"
        exit 1
    fi
    
    BACKUP_PATH="$BACKUP_DIR/$2"
    
    if [ ! -d "$BACKUP_PATH" ]; then
        echo "❌ Backup not found: $BACKUP_PATH"
        exit 1
    fi
    
    echo "📥 Restoring database from: $BACKUP_PATH"
    check_mongodb
    
    mongorestore --db $DB_NAME --drop $BACKUP_PATH/$DB_NAME
    
    if [ $? -eq 0 ]; then
        echo "✅ Database restored successfully"
    else
        echo "❌ Database restore failed"
        exit 1
    fi
}

mongodb_status() {
    if pgrep -x "mongod" > /dev/null; then
        echo "✅ MongoDB is running"
        systemctl status mongod --no-pager -l
    else
        echo "❌ MongoDB is not running"
    fi
}

start_mongodb() {
    echo "🚀 Starting MongoDB..."
    sudo systemctl start mongod
    sleep 2
    mongodb_status
}

stop_mongodb() {
    echo "🛑 Stopping MongoDB..."
    sudo systemctl stop mongod
    sleep 2
    mongodb_status
}

# Main script logic
case "$1" in
    "init")
        init_database
        ;;
    "verify")
        verify_database
        ;;
    "reset")
        reset_database
        ;;
    "backup")
        backup_database
        ;;
    "restore")
        restore_database "$@"
        ;;
    "status")
        mongodb_status
        ;;
    "start")
        start_mongodb
        ;;
    "stop")
        stop_mongodb
        ;;
    "help"|"--help"|"-h")
        show_help
        ;;
    "")
        show_help
        ;;
    *)
        echo "❌ Unknown command: $1"
        echo ""
        show_help
        exit 1
        ;;
esac