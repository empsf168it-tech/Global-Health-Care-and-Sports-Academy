<?php
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Pragma: no-cache");

include 'db_connect.php';

$admin_password = "ghcsa2026";
$login_error = "";
$is_logged_in = false;

if (isset($_GET['logout'])) {
    header("Location: admin.php");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST['password'])) {
    if ($_POST['password'] === $admin_password) {
        $is_logged_in = true;
    } else {
        $login_error = "Wrong password! Please try again.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Dashboard | Global Health Care &amp; Sports Academy</title>
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
  <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="assets/css/style.css?v=navy2" rel="stylesheet">
</head>
<body>

  <!-- Same Website Header -->
  <header class="site-header is-scrolled" role="banner">
    <div class="container">
      <div class="header-inner">
        <a href="index.html" class="brand-lockup">
          <img src="assets/images/logo.svg" alt="GHCSA Logo" class="brand-emblem" width="44" height="44">
          <span class="brand-text">
            <span class="brand-title">Global Health Care</span>
            <span class="brand-subtitle">&amp; Sports Academy</span>
          </span>
        </a>
        <div class="header-actions">
          <a href="index.html" class="btn-academy btn-outline-light-academy btn-sm-academy">Back to Website</a>
          <?php if ($is_logged_in): ?>
            <a href="admin.php?logout=1" class="btn-academy btn-gold btn-sm-academy">Logout</a>
          <?php endif; ?>
        </div>
      </div>
    </div>
  </header>

  <main style="padding-top: 130px; padding-bottom: 80px; min-height: 85vh;">
    <div class="container">

    <?php if (!$is_logged_in): ?>
      <!-- ADMIN LOGIN BOX -->
      <div class="mx-auto forms-submission-panel" style="max-width: 440px;">
        <div class="text-center mb-4">
          <span class="eyebrow eyebrow-gold mb-2">Restricted Area</span>
          <h2 class="h3 text-white mb-1">ADMIN LOGIN</h2>
          <p class="small mb-0">Enter admin password to view downloaded form leads.</p>
        </div>

        <?php if ($login_error): ?>
          <div class="alert alert-danger py-2 small text-center"><?php echo $login_error; ?></div>
        <?php endif; ?>

        <form method="POST" action="admin.php">
          <div class="mb-4">
            <label for="adminPassword" class="form-label form-label-academy text-white">Admin Password</label>
            <input type="password" id="adminPassword" name="password" class="form-control-academy" placeholder="Enter admin password" required autofocus>
          </div>
          <button type="submit" class="btn-academy btn-gold w-100">
            <i class="bi bi-shield-lock-fill"></i> LOGIN TO DASHBOARD
          </button>
        </form>
      </div>

    <?php else: ?>
      <!-- ADMIN DASHBOARD TABLE -->
      <?php
        $sql = "SELECT id, full_name, email, phone, submitted_at FROM membership_applications ORDER BY id DESC";
        $result = $conn->query($sql);
        $total_leads = $result ? $result->num_rows : 0;
      ?>

      <div class="forms-submission-panel mb-4">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <span class="eyebrow eyebrow-gold mb-1">Admin Dashboard</span>
            <h1 class="h2 text-white mb-1">FORM DOWNLOAD LEADS</h1>
            <p class="small mb-0">List of users who submitted their details to download membership forms.</p>
          </div>
          <div class="text-md-end">
            <span class="d-block small text-uppercase">Total Downloads</span>
            <span class="display-6 fw-bold text-white"><?php echo $total_leads; ?></span>
          </div>
        </div>
      </div>

      <div class="forms-submission-panel">
        <div class="table-responsive">
          <table class="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr>
                <th># ID</th>
                <th>Full Name</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Date &amp; Time</th>
              </tr>
            </thead>
            <tbody>
              <?php if ($result && $result->num_rows > 0): ?>
                <?php while($row = $result->fetch_assoc()): ?>
                  <tr>
                    <td class="fw-bold"><?php echo htmlspecialchars($row['id']); ?></td>
                    <td><?php echo htmlspecialchars($row['full_name']); ?></td>
                    <td><?php echo htmlspecialchars($row['email']); ?></td>
                    <td><?php echo htmlspecialchars($row['phone']); ?></td>
                    <td><?php echo date("d M Y, h:i A", strtotime($row['submitted_at'])); ?></td>
                  </tr>
                <?php endwhile; ?>
              <?php else: ?>
                <tr>
                  <td colspan="5" class="text-center py-4">No form downloads recorded yet.</td>
                </tr>
              <?php endif; ?>
            </tbody>
          </table>
        </div>
      </div>

      <!-- SPORTING INTEREST REGISTRATIONS SECTION -->
      <?php
        $interest_sql = "SELECT id, full_name, age, phone, email, sport_category, submitted_at FROM sport_interest_registrations ORDER BY id DESC";
        $interest_result = $conn->query($interest_sql);
        $total_registrations = $interest_result ? $interest_result->num_rows : 0;
      ?>

      <div class="forms-submission-panel mt-5 mb-4">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <span class="eyebrow eyebrow-gold mb-1">Homepage Welcome Popup</span>
            <h2 class="h2 text-white mb-1">SPORTING INTEREST REGISTRATIONS</h2>
            <p class="small mb-0">List of visitors who registered their sporting interest via the homepage welcome popup.</p>
          </div>
          <div class="text-md-end">
            <span class="d-block small text-uppercase">Total Registrations</span>
            <span class="display-6 fw-bold text-white"><?php echo $total_registrations; ?></span>
          </div>
        </div>
      </div>

      <div class="forms-submission-panel">
        <div class="table-responsive">
          <table class="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr>
                <th># ID</th>
                <th>Full Name</th>
                <th>Age</th>
                <th>Mobile Number</th>
                <th>Email Address</th>
                <th>Sport Category</th>
                <th>Date &amp; Time</th>
              </tr>
            </thead>
            <tbody>
              <?php if ($interest_result && $interest_result->num_rows > 0): ?>
                <?php while($interest_row = $interest_result->fetch_assoc()): ?>
                  <tr>
                    <td class="fw-bold"><?php echo htmlspecialchars($interest_row['id']); ?></td>
                    <td><?php echo htmlspecialchars($interest_row['full_name']); ?></td>
                    <td><?php echo ($interest_row['age'] !== null && $interest_row['age'] !== '') ? htmlspecialchars($interest_row['age']) : '&mdash;'; ?></td>
                    <td><?php echo htmlspecialchars($interest_row['phone']); ?></td>
                    <td><?php echo htmlspecialchars($interest_row['email']); ?></td>
                    <td><span class="badge px-3 py-2" style="background-color: #1E40AF;"><?php echo htmlspecialchars($interest_row['sport_category']); ?></span></td>
                    <td><?php echo date("d M Y, h:i A", strtotime($interest_row['submitted_at'])); ?></td>
                  </tr>
                <?php endwhile; ?>
              <?php else: ?>
                <tr>
                  <td colspan="7" class="text-center py-4">No sporting interest registrations recorded yet.</td>
                </tr>
              <?php endif; ?>
            </tbody>
          </table>
        </div>
      </div>
    <?php endif; ?>

    </div>
  </main>

</body>
</html>