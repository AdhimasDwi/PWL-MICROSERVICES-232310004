/**
 * @swagger
 * /health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Cek status API Gateway
 *     description: Memastikan API Gateway berjalan dengan baik
 *     responses:
 *       200:
 *         description: Gateway berjalan normal
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     tags:
 *       - Books
 *     summary: Menampilkan semua data buku
 *     responses:
 *       200:
 *         description: Berhasil mengambil data buku
 *
 *   post:
 *     tags:
 *       - Books
 *     summary: Menambahkan buku baru
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       201:
 *         description: Buku berhasil ditambahkan
 */

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     tags:
 *       - Books
 *     summary: Menampilkan buku berdasarkan ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Data buku ditemukan
 *
 *   put:
 *     tags:
 *       - Books
 *     summary: Mengubah data buku
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       200:
 *         description: Buku berhasil diupdate
 *
 *   delete:
 *     tags:
 *       - Books
 *     summary: Menghapus buku
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Buku berhasil dihapus
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Menampilkan semua user
 *     responses:
 *       200:
 *         description: Berhasil mengambil data user
 *
 *   post:
 *     tags:
 *       - Users
 *     summary: Menambahkan user baru
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User berhasil ditambahkan
 */

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     tags:
 *       - Users
 *     summary: Menampilkan user berdasarkan ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Data user ditemukan
 *
 *   put:
 *     tags:
 *       - Users
 *     summary: Mengubah data user
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: User berhasil diupdate
 *
 *   delete:
 *     tags:
 *       - Users
 *     summary: Menghapus user
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User berhasil dihapus
 */