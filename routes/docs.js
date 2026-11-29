import express from 'express'
const router = express.Router()

import fs from "fs";
import swaggerUi from 'swagger-ui-express'
// import apiDocs from '../documentations/apiDocs-1.json' assert { type: "json" };

// Baca file dokumentasi jika ada; jika tidak ada, kembalikan null (server tetap jalan)
const loadDoc = (fileName) => {
    const fileUrl = new URL(`../documentations/${fileName}`, import.meta.url)
    if (!fs.existsSync(fileUrl)) {
        console.warn(`[docs] ${fileName} tidak ditemukan, dokumentasi ini dinonaktifkan`)
        return null
    }
    return JSON.parse(fs.readFileSync(fileUrl, { encoding: "utf-8" }))
}

const serveDoc = (doc) => (req, res) => {
    if (!doc) {
        res.status(404).send({
            status: false,
            message: 'documentation not available'
        })
        return
    }
    res.send(swaggerUi.generateHTML(doc))
}

const apiDocsDTO1 = loadDoc("apiDocsDTO-1.json")
const apiDocsDitjenNakes1 = loadDoc("apiDocsDitjenNakes-1.json")
const apiDocsInfoHumas1 = loadDoc("apiDocsInfoHumas-1.json")
const apiDocsInfoSisrute1 = loadDoc("apiDocsInfoSisrute-1.json")
const apiDocsAspak1 = loadDoc("apiDocsAspak-1.json")
const apiDocsInm1 = loadDoc("apiDocsINM-1.json")

// DTO-PUSDATIN
router.use('/faskes/apidocs-1-dto', swaggerUi.serve, serveDoc(apiDocsDTO1))

// Ditjen Nakes
router.use('/faskes/apidoc-1-ditjen-nakes', swaggerUi.serve, serveDoc(apiDocsDitjenNakes1))

// Info Humas
router.use('/faskes/apidoc-1-info-humas', swaggerUi.serve, serveDoc(apiDocsInfoHumas1))

// Sisrute
router.use('/faskes/apidoc-1-sisrute', swaggerUi.serve, serveDoc(apiDocsInfoSisrute1))

// Direktorat Fasyankes Aspak
router.use('/faskes/apidocs-1-aspak', swaggerUi.serve, serveDoc(apiDocsAspak1))

// Direktorat Fasyankes INM
router.use('/faskes/apidocs-1-inm', swaggerUi.serve, serveDoc(apiDocsInm1))

export default router
