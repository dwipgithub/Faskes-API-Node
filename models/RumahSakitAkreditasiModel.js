import { QueryTypes } from 'sequelize'
import { databaseFKRTL } from '../config/Database.js'

export const getPengajuanSurvei = (req, callback) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) > 100 ? 100 : parseInt(req.query.limit) || 100

    const startIndex = (page - 1) * limit
    const endIndex = limit

    const sqlSelect = 'SELECT db_akreditasi.pengajuan_survei.id, ' +
        'db_akreditasi.pengajuan_survei.kode_rs, ' +
        'db_akreditasi.pengajuan_survei.lembaga_akreditasi_id, ' +
        'db_akreditasi.pengajuan_survei.tanggal_pengajuan_survei, ' +
        'db_akreditasi.pengajuan_survei.created_at, ' +
        'db_akreditasi.pengajuan_survei.modified_at '
    
    const sqlFrom = 'FROM db_akreditasi.pengajuan_survei '
    
    const sqlOrder = 'ORDER BY db_akreditasi.pengajuan_survei.id ' 

    const sqlLimit = 'LIMIT ? '
            
    const sqlOffSet = 'OFFSET ?'

    const sqlWhere = 'WHERE '

    const filter = []
    const sqlFilterValue = []

    // const provinsiId = req.query.provinsiId || null

    // if (provinsiId != null) {
    //     filter.push("db_akreditasi.`pengajuan_survei`.provinsi_id = ?")
    //     sqlFilterValue.push(provinsiId)
    // }

    // let sqlFilter = ''
    // if (filter.length != 0) { 
    //     filter.forEach((value, index) => {
    //         if (index == 0) {
    //             sqlFilter = sqlWhere.concat(value)
    //         } else if (index > 0) {
    //             sqlFilter = sqlFilter.concat(' and ').concat(value)
    //         }
    //     })
    // }

    sqlFilterValue.push(endIndex)
    sqlFilterValue.push(startIndex)

    const sql = sqlSelect.concat(sqlFrom).concat(sqlOrder).concat(sqlLimit).concat(sqlOffSet)

    databaseFKRTL.query(sql, {
        type: QueryTypes.SELECT,
        replacements: sqlFilterValue
    }).then((res) => {
        const sqlSelectCount = 'SELECT count(db_akreditasi.pengajuan_survei.id) as total_row_count '
        const sqlCount = sqlSelectCount.concat(sqlFrom)
        databaseFKRTL.query(sqlCount, {
            type: QueryTypes.SELECT,
            replacements: sqlFilterValue
        })
        .then(
            (resCount) => {
                const data = {
                    totalRowCount: resCount[0].total_row_count,
                    page: page,
                    limit: limit,
                    data: res
                }
                callback(null, data)
            },(error) => {
                throw error
            }
        )
        .catch((error) => {
            throw error
        })
    })
    .catch((error) => {
        callback(error, null)
    })
}

export const getSurvei = (req, callback) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) > 100 ? 100 : parseInt(req.query.limit) || 100

    const startIndex = (page - 1) * limit
    const endIndex = limit

    const sqlSelect = 'SELECT db_akreditasi.survei.id, ' +
        'db_akreditasi.survei.pengajuan_survei_id, ' +
        'db_akreditasi.survei.tanggal_mulai, ' +
        'db_akreditasi.survei.created_at, ' +
        'db_akreditasi.survei.modified_at '
    
    const sqlFrom = 'FROM db_akreditasi.survei '
    
    const sqlOrder = 'ORDER BY db_akreditasi.survei.id ' 

    const sqlLimit = 'LIMIT ? '
            
    const sqlOffSet = 'OFFSET ?'

    const sqlWhere = 'WHERE '

    const filter = []
    const sqlFilterValue = []

    sqlFilterValue.push(endIndex)
    sqlFilterValue.push(startIndex)

    const sql = sqlSelect.concat(sqlFrom).concat(sqlOrder).concat(sqlLimit).concat(sqlOffSet)

    databaseFKRTL.query(sql, {
        type: QueryTypes.SELECT,
        replacements: sqlFilterValue
    }).then((res) => {
        const sqlSelectCount = 'SELECT count(db_akreditasi.survei.id) as total_row_count '
        const sqlCount = sqlSelectCount.concat(sqlFrom)
        databaseFKRTL.query(sqlCount, {
            type: QueryTypes.SELECT,
            replacements: sqlFilterValue
        })
        .then(
            (resCount) => {
                const data = {
                    totalRowCount: resCount[0].total_row_count,
                    page: page,
                    limit: limit,
                    data: res
                }
                callback(null, data)
            },(error) => {
                throw error
            }
        )
        .catch((error) => {
            throw error
        })
    })
    .catch((error) => {
        callback(error, null)
    })
}

export const getSurveiDetail = (req, callback) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) > 100 ? 100 : parseInt(req.query.limit) || 100

    const startIndex = (page - 1) * limit
    const endIndex = limit

    const sqlSelect = 'SELECT db_akreditasi.survei_detail.id, ' +
        'db_akreditasi.survei_detail.survei_id, ' +
        'db_akreditasi.survei_detail.nik_surveior, ' +
        'db_akreditasi.survei_detail.nama_surveior, ' +
        'db_akreditasi.survei_detail.created_at, ' +
        'db_akreditasi.survei_detail.modified_at '
    
    const sqlFrom = 'FROM db_akreditasi.survei_detail '
    
    const sqlOrder = 'ORDER BY db_akreditasi.survei_detail.id ' 

    const sqlLimit = 'LIMIT ? '
            
    const sqlOffSet = 'OFFSET ?'

    const sqlWhere = 'WHERE '

    const filter = []
    const sqlFilterValue = []

    sqlFilterValue.push(endIndex)
    sqlFilterValue.push(startIndex)

    const sql = sqlSelect.concat(sqlFrom).concat(sqlOrder).concat(sqlLimit).concat(sqlOffSet)

    databaseFKRTL.query(sql, {
        type: QueryTypes.SELECT,
        replacements: sqlFilterValue
    }).then((res) => {
        const sqlSelectCount = 'SELECT count(db_akreditasi.survei_detail.id) as total_row_count '
        const sqlCount = sqlSelectCount.concat(sqlFrom)
        databaseFKRTL.query(sqlCount, {
            type: QueryTypes.SELECT,
            replacements: sqlFilterValue
        })
        .then(
            (resCount) => {
                const data = {
                    totalRowCount: resCount[0].total_row_count,
                    page: page,
                    limit: limit,
                    data: res
                }
                callback(null, data)
            },(error) => {
                throw error
            }
        )
        .catch((error) => {
            throw error
        })
    })
    .catch((error) => {
        callback(error, null)
    })
}

export const getRekomendasi = (req, callback) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) > 100 ? 100 : parseInt(req.query.limit) || 100

    const startIndex = (page - 1) * limit
    const endIndex = limit

    const sqlSelect = 'SELECT db_akreditasi.rekomendasi.id, ' +
        'db_akreditasi.rekomendasi.survei_id, ' +
        'db_akreditasi.rekomendasi.url_rekomendasi_survei, ' +
        'db_akreditasi.rekomendasi.tanggal_surat_pengajuan_sertifikat, ' +
        'db_akreditasi.rekomendasi.tanggal_terbit_sertifikat, ' +
        'db_akreditasi.rekomendasi.tanggal_kadaluarsa_sertifikat, ' +
        'db_akreditasi.rekomendasi.capaian_akreditasi_id, ' +
        'db_akreditasi.rekomendasi.created_at, ' +
        'db_akreditasi.rekomendasi.modified_at '
    
    const sqlFrom = 'FROM db_akreditasi.rekomendasi '
    
    const sqlOrder = 'ORDER BY db_akreditasi.rekomendasi.id ' 

    const sqlLimit = 'LIMIT ? '
            
    const sqlOffSet = 'OFFSET ?'

    const sqlWhere = 'WHERE '

    const filter = []
    const sqlFilterValue = []

    sqlFilterValue.push(endIndex)
    sqlFilterValue.push(startIndex)

    const sql = sqlSelect.concat(sqlFrom).concat(sqlOrder).concat(sqlLimit).concat(sqlOffSet)

    databaseFKRTL.query(sql, {
        type: QueryTypes.SELECT,
        replacements: sqlFilterValue
    }).then((res) => {
        const sqlSelectCount = 'SELECT count(db_akreditasi.rekomendasi.id) as total_row_count '
        const sqlCount = sqlSelectCount.concat(sqlFrom)
        databaseFKRTL.query(sqlCount, {
            type: QueryTypes.SELECT,
            replacements: sqlFilterValue
        })
        .then(
            (resCount) => {
                const data = {
                    totalRowCount: resCount[0].total_row_count,
                    page: page,
                    limit: limit,
                    data: res
                }
                callback(null, data)
            },(error) => {
                throw error
            }
        )
        .catch((error) => {
            throw error
        })
    })
    .catch((error) => {
        callback(error, null)
    })
}

export const getSertifikasi = (req, callback) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) > 100 ? 100 : parseInt(req.query.limit) || 100

    const startIndex = (page - 1) * limit
    const endIndex = limit

    const sqlSelect = 'SELECT db_akreditasi.sertifikasi.id, ' +
        'db_akreditasi.sertifikasi.rekomendasi_id, ' +
        'db_akreditasi.sertifikasi.url_sertifikat_akreditasi, ' +
        'db_akreditasi.sertifikasi.tanggal_terbit, ' +
        'db_akreditasi.sertifikasi.tanggal_kadaluarsa, ' +
        'db_akreditasi.sertifikasi.capaian_akreditasi_id, ' +
        'db_akreditasi.sertifikasi.created_at, ' +
        'db_akreditasi.sertifikasi.modified_at '
    
    const sqlFrom = 'FROM db_akreditasi.sertifikasi '
    
    const sqlOrder = 'ORDER BY db_akreditasi.sertifikasi.id ' 

    const sqlLimit = 'LIMIT ? '
            
    const sqlOffSet = 'OFFSET ?'

    const sqlWhere = 'WHERE '

    const filter = []
    const sqlFilterValue = []

    sqlFilterValue.push(endIndex)
    sqlFilterValue.push(startIndex)

    const sql = sqlSelect.concat(sqlFrom).concat(sqlOrder).concat(sqlLimit).concat(sqlOffSet)

    databaseFKRTL.query(sql, {
        type: QueryTypes.SELECT,
        replacements: sqlFilterValue
    }).then((res) => {
        const sqlSelectCount = 'SELECT count(db_akreditasi.sertifikasi.id) as total_row_count '
        const sqlCount = sqlSelectCount.concat(sqlFrom)
        databaseFKRTL.query(sqlCount, {
            type: QueryTypes.SELECT,
            replacements: sqlFilterValue
        })
        .then(
            (resCount) => {
                const data = {
                    totalRowCount: resCount[0].total_row_count,
                    page: page,
                    limit: limit,
                    data: res
                }
                callback(null, data)
            },(error) => {
                throw error
            }
        )
        .catch((error) => {
            throw error
        })
    })
    .catch((error) => {
        callback(error, null)
    })
}

export const getSertifikasiTTE = (req, callback) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) > 100 ? 100 : parseInt(req.query.limit) || 100

    const startIndex = (page - 1) * limit
    const endIndex = limit

    const sqlSelect = 'SELECT db_akreditasi.Sertifikat_progres1.id, ' +
        'db_akreditasi.Sertifikat_progres1.id_rekomendasi, ' +
        'db_akreditasi.Sertifikat_progres1.lembaga, ' +
        'db_akreditasi.Sertifikat_progres1.mutu, ' +
        'db_akreditasi.Sertifikat_progres1.keterangan, ' +
        'db_akreditasi.Sertifikat_progres1.dirjen, ' +
        'db_akreditasi.Sertifikat_progres1.tgl_dibuat_lembaga, ' +
        'db_akreditasi.Sertifikat_progres1.tgl_dibuat_mutu, ' +
        'db_akreditasi.Sertifikat_progres1.tgl_dibuat_dirjen, ' +
        'db_akreditasi.Sertifikat_progres1.sertifikat_1, ' +
        'db_akreditasi.Sertifikat_progres1.sertifikat_2 '
    
    const sqlFrom = 'FROM db_akreditasi.Sertifikat_progres1 '
    
    const sqlOrder = 'ORDER BY db_akreditasi.Sertifikat_progres1.id ' 

    const sqlLimit = 'LIMIT ? '
            
    const sqlOffSet = 'OFFSET ?'

    const sqlWhere = 'WHERE '

    const filter = []
    const sqlFilterValue = []

    sqlFilterValue.push(endIndex)
    sqlFilterValue.push(startIndex)

    const sql = sqlSelect.concat(sqlFrom).concat(sqlOrder).concat(sqlLimit).concat(sqlOffSet)

    databaseFKRTL.query(sql, {
        type: QueryTypes.SELECT,
        replacements: sqlFilterValue
    }).then((res) => {
        const sqlSelectCount = 'SELECT count(db_akreditasi.Sertifikat_progres1.id) as total_row_count '
        const sqlCount = sqlSelectCount.concat(sqlFrom)
        databaseFKRTL.query(sqlCount, {
            type: QueryTypes.SELECT,
            replacements: sqlFilterValue
        })
        .then(
            (resCount) => {
                const data = {
                    totalRowCount: resCount[0].total_row_count,
                    page: page,
                    limit: limit,
                    data: res
                }
                callback(null, data)
            },(error) => {
                throw error
            }
        )
        .catch((error) => {
            throw error
        })
    })
    .catch((error) => {
        callback(error, null)
    })
}


export const getRumahSakitAkreditasi = (req, callback) => {

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const requestedLimit = parseInt(req.query.limit, 10) || 100;
    const limit = Math.min(100, Math.max(1, requestedLimit));

    const startIndex = (page - 1) * limit;

    const latestRekomendasi = `
        SELECT
            rekomendasi.id,
            rekomendasi.survei_id,
            rekomendasi.capaian_akreditasi_Id,
            rekomendasi.tanggal_terbit_sertifikat,
            rekomendasi.tanggal_kadaluarsa_sertifikat,
            rekomendasi.created_at
        FROM db_akreditasi.rekomendasi
        WHERE NOT EXISTS (
            SELECT 1
            FROM db_akreditasi.rekomendasi AS rekomendasi_lebih_baru
            WHERE rekomendasi_lebih_baru.survei_id = rekomendasi.survei_id
                AND (
                    rekomendasi_lebih_baru.created_at > rekomendasi.created_at
                    OR (
                        rekomendasi_lebih_baru.created_at <=> rekomendasi.created_at
                        AND rekomendasi_lebih_baru.id > rekomendasi.id
                    )
                    OR (
                        rekomendasi_lebih_baru.created_at IS NOT NULL
                        AND rekomendasi.created_at IS NULL
                    )
                )
        )
    `;

    const sqlSource = `
            SELECT
                f.RUMAH_SAKIT AS nama_faskes,
                f.provinsi_id,
                p.nama AS propinsi,
                f.kab_kota_id,
                k.nama AS kabkot,
                f.ALAMAT AS alamat,
                ca.nama AS status_akreditasi,
                s.tanggal_terbit AS tgl_mulai_sertifikat,
                s.tanggal_kadaluarsa AS tgl_akhir_sertifikat,
                ps.kode_rs,
                s.id AS akreditasi_id,
                2 AS prioritas_sumber,
                s.id AS id_urutan

            FROM db_akreditasi.sertifikasi s

            INNER JOIN db_akreditasi.capaian_akreditasi ca
                ON s.capaian_akreditasi_id = ca.id

            INNER JOIN (${latestRekomendasi}) r
                ON s.rekomendasi_id = r.id

            INNER JOIN db_akreditasi.survei sv
                ON r.survei_id = sv.id

            INNER JOIN db_akreditasi.pengajuan_survei ps
                ON sv.pengajuan_survei_id = ps.id

            INNER JOIN db_fasyankes.\`data\` f
                ON ps.kode_rs = f.Propinsi

            INNER JOIN db_fasyankes.kab_kota k
                ON k.id = f.kab_kota_id

            INNER JOIN db_fasyankes.provinsi p
                ON p.id = f.provinsi_id


            UNION ALL


            SELECT
                f.RUMAH_SAKIT AS nama_faskes,
                f.provinsi_id,
                p.nama AS propinsi,
                f.kab_kota_id,
                k.nama AS kabkot,
                f.ALAMAT AS alamat,
                ca.nama AS status_akreditasi,
                r.tanggal_terbit_sertifikat AS tgl_mulai_sertifikat,
                r.tanggal_kadaluarsa_sertifikat AS tgl_akhir_sertifikat,
                ps.kode_rs,
                r.id AS akreditasi_id,
                1 AS prioritas_sumber,
                r.id AS id_urutan

            FROM db_akreditasi.Sertifikat_progres1 sp

            INNER JOIN (${latestRekomendasi}) r
                ON sp.id_rekomendasi = r.id

            INNER JOIN db_akreditasi.capaian_akreditasi ca
                ON r.capaian_akreditasi_Id = ca.id

            INNER JOIN db_akreditasi.survei sv
                ON r.survei_id = sv.id

            INNER JOIN db_akreditasi.pengajuan_survei ps
                ON sv.pengajuan_survei_id = ps.id

            INNER JOIN db_fasyankes.\`data\` f
                ON ps.kode_rs = f.Propinsi

            INNER JOIN db_fasyankes.kab_kota k
                ON k.id = f.kab_kota_id

            INNER JOIN db_fasyankes.provinsi p
                ON p.id = f.provinsi_id

            WHERE sp.dirjen = 1
    `;

    const sqlLatest = `
        NOT EXISTS (
            SELECT 1
            FROM (${sqlSource}) AS lebih_baru
            WHERE lebih_baru.kode_rs <=> akreditasi.kode_rs
                AND (
                    lebih_baru.tgl_mulai_sertifikat > akreditasi.tgl_mulai_sertifikat
                    OR (
                        akreditasi.tgl_mulai_sertifikat IS NULL
                        AND lebih_baru.tgl_mulai_sertifikat IS NOT NULL
                    )
                    OR (
                        lebih_baru.tgl_mulai_sertifikat <=> akreditasi.tgl_mulai_sertifikat
                        AND (
                            lebih_baru.prioritas_sumber < akreditasi.prioritas_sumber
                            OR (
                                lebih_baru.prioritas_sumber = akreditasi.prioritas_sumber
                                AND lebih_baru.id_urutan > akreditasi.id_urutan
                            )
                        )
                    )
                )
        )
    `;


    // ==========================================
    // 2. FILTER DATA
    // ==========================================

    const provinsiId = req.query.provinsiId || null;
    const kabKotaId = req.query.kabKotaId || null;
    const namaFaskes = req.query.namaFaskes || null;
    const filter = [];
    const sqlFilterValue = [];

    if (provinsiId != null) {
        filter.push("rumah_sakit.provinsi_id = ?");
        sqlFilterValue.push(provinsiId);
    }

    if (kabKotaId != null) {
        filter.push("rumah_sakit.kab_kota_id = ?");
        sqlFilterValue.push(kabKotaId);
    }

    if (namaFaskes != null) {
        filter.push("rumah_sakit.nama_faskes LIKE ?");
        sqlFilterValue.push('%' + namaFaskes + '%');
    }

    // tanpa filter -> jangan tulis "WHERE" kosong (menyebabkan ER_PARSE_ERROR)
    const sqlHospitalFilter = filter.length ? `WHERE ${filter.join(' AND ')}` : '';
    const sqlHospitals = `
        SELECT
            f.Propinsi AS kode_rs,
            f.RUMAH_SAKIT AS nama_faskes,
            f.provinsi_id,
            p.nama AS propinsi,
            f.kab_kota_id,
            k.nama AS kabkota,
            f.kecamatan_id,
            kecamatan.nama AS kecamatan,
            f.kelurahan_id,
            kelurahan.nama AS kelurahan,
            f.ALAMAT AS alamat
        FROM db_fasyankes.\`data\` f
        LEFT JOIN db_fasyankes.kab_kota k
            ON k.id = f.kab_kota_id
        LEFT JOIN db_fasyankes.provinsi p
            ON p.id = f.provinsi_id
        LEFT JOIN db_fasyankes.kecamatan
            ON db_fasyankes.kecamatan.id = f.kecamatan_id
        LEFT JOIN db_fasyankes.kelurahan
            ON db_fasyankes.kelurahan.id = f.kelurahan_id
        WHERE f.Propinsi NOT IN ("9999999", "7371435", "7371121", "")
            AND f.JENIS NOT IN ('20', '21')
    `;


    // ==========================================
    // 3. QUERY DATA
    // ==========================================

    const sqlData = `
        SELECT
            rumah_sakit.nama_faskes,
            rumah_sakit.provinsi_id,
            rumah_sakit.propinsi,
            rumah_sakit.kab_kota_id,
            rumah_sakit.kabkota,
            rumah_sakit.kecamatan_id,
            rumah_sakit.kecamatan,
            rumah_sakit.kelurahan_id,
            rumah_sakit.kelurahan,
            rumah_sakit.alamat,
            akreditasi.status_akreditasi,
            akreditasi.tgl_mulai_sertifikat,
            akreditasi.tgl_akhir_sertifikat,
            DATEDIFF(DATE(akreditasi.tgl_akhir_sertifikat), CURDATE()) AS sisa_hari_berlaku,
            CASE
                WHEN akreditasi.akreditasi_id IS NULL THEN NULL
                WHEN akreditasi.tgl_akhir_sertifikat IS NULL THEN 'tanggal_tidak_tersedia'
                WHEN DATE(akreditasi.tgl_akhir_sertifikat) < CURDATE() THEN 'sudah_melewati_batas'
                WHEN DATE(akreditasi.tgl_akhir_sertifikat) <= DATE_ADD(CURDATE(), INTERVAL 90 DAY) THEN 'mendekati_batas'
                ELSE 'masih_lama'
            END AS status_masa_berlaku,
            rumah_sakit.kode_rs,
            akreditasi.akreditasi_id
        FROM (
            SELECT rumah_sakit.*
            FROM (${sqlHospitals}) AS rumah_sakit
            ${sqlHospitalFilter}
            ORDER BY rumah_sakit.kode_rs
            LIMIT ?
            OFFSET ?
        ) AS rumah_sakit
        LEFT JOIN (${sqlSource}) AS akreditasi
            ON akreditasi.kode_rs = rumah_sakit.kode_rs
            AND ${sqlLatest}
        ORDER BY rumah_sakit.kode_rs
    `;

    const replacementsData = [
        ...sqlFilterValue,
        limit,
        startIndex
    ];


    // ==========================================
    // 4. QUERY COUNT
    // ==========================================

    const sqlCount = `
        SELECT
            COUNT(*) AS total_row_count
        FROM (
            SELECT rumah_sakit.kode_rs
            FROM (${sqlHospitals}) AS rumah_sakit
            ${sqlHospitalFilter}
            GROUP BY rumah_sakit.kode_rs
        ) AS total_rumah_sakit
    `;

    const replacementsCount = [...sqlFilterValue];


    // ==========================================
    // 5. EKSEKUSI QUERY
    // ==========================================

    databaseFKRTL.query(sqlData, {
        type: QueryTypes.SELECT,
        replacements: replacementsData
    })
    .then((res) => {

        return databaseFKRTL.query(sqlCount, {
            type: QueryTypes.SELECT,
            replacements: replacementsCount
        })
        .then((resCount) => {

            const data = {
                totalRowCount: resCount[0].total_row_count,
                page: page,
                limit: limit,
                data: res.map((item) => ({
                    kode: item.kode_rs,
                    nama: item.nama_faskes,
                    lokasi: {
                        alamat: item.alamat,
                        propinsi: {
                            id: item.provinsi_id,
                            nama: item.propinsi
                        },
                        kabKota: {
                            id: item.kab_kota_id,
                            nama: item.kabkota
                        },
                        kecamatan: {
                            id: item.kecamatan_id,
                            nama: item.kecamatan
                        },
                        kelurahan: {
                            id: item.kelurahan_id,
                            nama: item.kelurahan
                        }
                    },
                    akreditasi: {
                        status: item.status_akreditasi,
                        tanggalMulaiSertifikat: item.tgl_mulai_sertifikat,
                        tanggalAkhirSertifikat: item.tgl_akhir_sertifikat,
                        sisaHariBerlaku: item.sisa_hari_berlaku,
                        statusMasaBerlaku: item.status_masa_berlaku
                    }
                }))
            };

            callback(null, data);

        });

    })
    .catch((error) => {
        callback(error, null);
    });

};


// export const getRumahSakitAkreditasi = (req, callback) => {
//     const page = parseInt(req.query.page) || 1
//     const limit = parseInt(req.query.limit) > 100 ? 100 : parseInt(req.query.limit) || 100

//     const startIndex = (page - 1) * limit
//     const endIndex = limit

//     const sqlSelect = 'SELECT '+
//     'akreditasi.nama_faskes, '+
//     'akreditasi.provinsi_id, '+
//     'akreditasi.propinsi, '+
//     'akreditasi.kab_kota_id, '+
//     'akreditasi.kabkot, '+
//     'akreditasi.alamat, '+
//     'akreditasi.status_akreditasi, '+
//     'MAX(akreditasi.tgl_mulai_sertifikat) as tgl_mulai_sertifikat, '+
//     'akreditasi.tgl_akhir_sertifikat, '+  
//     'akreditasi.kode_rs ' 
    

//     const sqlFrom = 'FROM ('+
//     'SELECT '+
//     'db_fasyankes.`data`.RUMAH_SAKIT as nama_faskes, '+
//     'db_fasyankes.`data`.provinsi_id, '+
//     'db_fasyankes.provinsi.nama as propinsi, '+
//     'db_fasyankes.`data`.kab_kota_id, '+
//     'db_fasyankes.kab_kota.nama as kabkot, '+
//     'db_fasyankes.`data`.ALAMAT as alamat, '+
//     'db_akreditasi.capaian_akreditasi.nama AS `status_akreditasi`, '+
//     ' MAX(db_akreditasi.sertifikasi.tanggal_terbit) as tgl_mulai_sertifikat, '+
//     'db_akreditasi.sertifikasi.tanggal_kadaluarsa as tgl_akhir_sertifikat,   '+
//     'db_akreditasi.pengajuan_survei.kode_rs '+
//     'FROM  db_akreditasi.sertifikasi '+
//     'INNER JOIN db_akreditasi.capaian_akreditasi ON  db_akreditasi.sertifikasi.capaian_akreditasi_id = db_akreditasi.capaian_akreditasi.id '+
//     'INNER JOIN db_akreditasi.rekomendasi ON  db_akreditasi.sertifikasi.rekomendasi_id = db_akreditasi.rekomendasi.id '+
//     'INNER JOIN db_akreditasi.survei ON db_akreditasi.rekomendasi.survei_id = db_akreditasi.survei.id '+
//     'INNER JOIN db_akreditasi.pengajuan_survei ON db_akreditasi.survei.pengajuan_survei_id = db_akreditasi.pengajuan_survei.id '+
//     'INNER JOIN db_fasyankes.`data` ON db_akreditasi.pengajuan_survei.kode_rs = db_fasyankes.`data`.Propinsi '+
//     'INNER JOIN db_fasyankes.kab_kota ON db_fasyankes.kab_kota.id = db_fasyankes.`data`.kab_kota_id '+
//     'INNER JOIN db_fasyankes.provinsi ON db_fasyankes.provinsi.id = db_fasyankes.`data`.provinsi_id '+
//     'GROUP BY db_akreditasi.pengajuan_survei.kode_rs '+
//     'UNION '+
//     'SELECT  '+
//     'db_fasyankes.`data`.RUMAH_SAKIT as nama_faskes, '+
//     'db_fasyankes.`data`.provinsi_id, '+
//     'db_fasyankes.provinsi.nama as propinsi, '+
//     'db_fasyankes.`data`.kab_kota_id, '+
//     'db_fasyankes.kab_kota.nama as kabkot, '+
//     'db_fasyankes.`data`.ALAMAT as alamat, '+
//     'db_akreditasi.capaian_akreditasi.nama AS `status`, '+
//     'MAX(db_akreditasi.rekomendasi.tanggal_terbit_sertifikat) as tanggal_terbit, '+
//     'db_akreditasi.rekomendasi.tanggal_kadaluarsa_sertifikat as tanggal_kadaluarsa,   '+
//     'db_akreditasi.pengajuan_survei.kode_rs '+
//     'FROM  db_akreditasi.Sertifikat_progres1 '+
//     'INNER JOIN db_akreditasi.rekomendasi ON  db_akreditasi.Sertifikat_progres1.id_rekomendasi = db_akreditasi.rekomendasi.id '+
//     'INNER JOIN db_akreditasi.capaian_akreditasi ON  db_akreditasi.rekomendasi.capaian_akreditasi_Id = db_akreditasi.capaian_akreditasi.id '+
//     'INNER JOIN db_akreditasi.survei ON db_akreditasi.rekomendasi.survei_id = db_akreditasi.survei.id '+
//     'INNER JOIN db_akreditasi.pengajuan_survei ON db_akreditasi.survei.pengajuan_survei_id = db_akreditasi.pengajuan_survei.id '+
//     'INNER JOIN db_fasyankes.`data` ON db_akreditasi.pengajuan_survei.kode_rs = db_fasyankes.`data`.Propinsi '+
//     'INNER JOIN db_fasyankes.kab_kota ON db_fasyankes.kab_kota.id = db_fasyankes.`data`.kab_kota_id '+
//     'INNER JOIN db_fasyankes.provinsi ON db_fasyankes.provinsi.id = db_fasyankes.`data`.provinsi_id '+
//     'WHERE db_akreditasi.Sertifikat_progres1.dirjen = 1 '+
//     'GROUP BY db_akreditasi.pengajuan_survei.kode_rs '+
//     ') akreditasi '
//     // 'GROUP BY akreditasi.kode_rs'

//     const sqlOrder = 'ORDER BY akreditasi.kode_rs ' 

//     const sqlLimit = 'LIMIT ? ' 
            
//     const sqlOffSet = 'OFFSET ?'
//     const sqlWhere = ' WHERE '
//     const sqlGroupBy = 'GROUP BY akreditasi.kode_rs '

//     const filter = []
//     const sqlFilterValue = []

//     const provinsiId = req.query.provinsiId || null
//     const kabKotaId = req.query.kabKotaId || null
//     const namaFaskes = req.query.namaFaskes || null

    
//     if (provinsiId != null) {
//         filter.push(" akreditasi.provinsi_id = ? ")
//         sqlFilterValue.push((provinsiId))
//     }

//     if (kabKotaId != null) {
//         filter.push(" akreditasi.kab_kota_id = ? ")
//         sqlFilterValue.push((kabKotaId))
//     }

//     if (namaFaskes != null) {
//         filter.push(" akreditasi.nama_faskes like ? ")
//         sqlFilterValue.push('%'.concat(namaFaskes).concat('%'))
//     }

//     sqlFilterValue.push(endIndex)
//     sqlFilterValue.push(startIndex)


//     let sqlFilter = ''
//     if (filter.length == 0) {
//         sqlFilter = ' ' 
//     } else {
//         filter.forEach((value, index) => {
//             if (index == 0) {
//                 sqlFilter = sqlWhere.concat(value)
//             } else if (index > 0) {
//                 sqlFilter = sqlFilter.concat(' and ').concat(value)
//             }
//         })
//     }

//     const sql = sqlSelect.concat(sqlFrom).concat(sqlFilter).concat(sqlGroupBy).concat(sqlOrder).concat(sqlLimit).concat(sqlOffSet)

//     // const from = 


//     databaseFKRTL.query(sql, {
//         type: QueryTypes.SELECT,
//         replacements: sqlFilterValue
//     }).then((res) => {
//         const sqlSelectCount = 'SELECT count(akreditasi.nama_faskes) as total_row_count '
//         const sqlCount = sqlSelectCount.concat(sqlFrom).concat(sqlFilter)
//         databaseFKRTL.query(sqlCount, {
//             type: QueryTypes.SELECT,
//             replacements: sqlFilterValue
//         })
//         .then(
//             (resCount) => {
//                 const data = {
//                     totalRowCount: resCount[0].total_row_count,
//                     page: page,
//                     limit: limit,
//                     data: res
//                 }
//                 callback(null, data)
//             },(error) => {
//                 throw error
//             }
//         )
//         .catch((error) => {
//             throw error
//         })
//     })
//     .catch((error) => {
//         callback(error, null)
//     })
// }