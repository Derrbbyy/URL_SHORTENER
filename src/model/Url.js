import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Url = sequelize.define('Url', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    originalUrl: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
            isUrl: true
        }
    },
    shortCode: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            len: [4, 10]
        }
    },
    clicks: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
});

export default Url;
