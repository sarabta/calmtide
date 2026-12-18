# Calmtide on a Samsung TV

Two ways to get Calmtide on a Samsung television.

## The quick way: nothing to install

Open the **Internet** app on the TV and go to **calmtide.org/tv**. This is the same TV version, made for the
remote control: arrows to move, **OK** to choose, **Back** to return.

## Installing it as an app on your own TV

This puts a Calmtide icon in the TV's app list. It uses Samsung's "developer mode", which lets you install an
app you built yourself on your own set. It takes about half an hour the first time. The steps follow Samsung's
own instructions at developer.samsung.com/smarttv.

**You need**

- A computer (Windows, Mac or Linux) on the **same Wi-Fi or network** as the TV.
- A free Samsung account.
- The file `CalmtideTV.wgt`: download it from https://calmtide.org/tv/CalmtideTV.wgt (all four languages) or
  https://calmtide.org/tv/CalmtideTV-en.wgt (English only).

### 1. On the computer: install Samsung's tools (once)

1. Download **Tizen Studio** from Samsung's developer site and run the installer.
2. When it finishes it offers to open the **Package Manager**; open it.
3. In the Package Manager choose the **Extension SDK** tab and install both:
   - **TV Extensions**
   - **Samsung Certificate Extension**

### 2. On the TV: switch developer mode on (once)

1. Make sure the TV's software is up to date.
2. Open **Smart Hub**, go to the **Apps** panel, and open **App Settings**.
3. On the remote, type **1 2 3 4 5** (on the slim remote, use the on-screen number pad).
   A "Developer mode" box appears.
4. Switch **Developer mode** to **On**.
5. Type in the **IP address of your computer**, then choose **OK**.
6. **Restart the TV** (hold the power button until it restarts, or unplug it for a few seconds).
7. Open **Apps** again: the words **Develop Mode** now show at the top.

You will also need the **TV's own IP address**. It is usually under
Settings → General → Network → Network Status → IP Settings.

### 3. Connect the computer to the TV

1. In Tizen Studio open **Tools → Device Manager**.
2. Click **Remote Device Manager**, then **+**.
3. Give it a name, type the **TV's IP address**, leave the port as it is (26101), and click **Add**.
4. Back in the Device Manager, select the TV and switch **Connection** to **On**.

### 4. Create your signing certificate (once)

Samsung only lets a TV run apps signed for that TV.

1. In Tizen Studio open **Tools → Certificate Manager**.
2. If it asks about "Migration for Certificate Profile", click **Cancel**.
3. Click **+**, choose **Samsung**, then **TV**, then **Next**. Give the profile a name (for example `calmtide`).
4. **Author certificate:** choose **Create a new author certificate**, fill in the form, and **sign in with your
   Samsung account** when asked. Pick a folder for the backup.
5. **Distributor certificate:** choose **Create a new distributor certificate**. Leave the privilege level as
   offered, and add your TV's device ID (DUID) by clicking **+** next to the connected TV in the list.
6. Click **Finish**.

### 5. Install Calmtide

1. In Tizen Studio choose **File → Import**.
2. Pick **Tizen → Tizen Project**, then **Next**.
3. Choose **archive file**, click **Browse**, and select `CalmtideTV.wgt`. Click **Next**.
4. If it says "Not installed profile" or "Not installed version", choose profile **tv-samsung** and the highest
   version offered. Tick the project and click **Finish**.
5. In the Project Explorer, right-click the **CalmtideTV** project and choose **Run As → Tizen Web Application**.

Calmtide is installed and opens on the TV. From then on it is in the TV's app list like any other app.

### If something goes wrong

- **"1010: App install fail"**: nearly always the certificate. Check that the distributor certificate includes
  this TV's DUID (step 4.5), then run again.
- **The TV does not appear, or will not connect**: check both are on the same network, that the IP address typed
  into the TV in step 2.5 is this computer's, and that the TV was restarted afterwards.
- **"1013: App run fail"**: run it again, or restart the TV.

### Updating later

Import the newer `CalmtideTV.wgt` and run it the same way. The TV replaces the old version.

### For people who prefer the command line

With the TV connected (`sdb devices` lists it) and a certificate profile created as above:

    tizen package -t wgt -s <profile name> -- <folder containing config.xml>
    tizen install -s <device serial> --name CalmtideTV.wgt -- <folder containing the .wgt>

## What the TV version includes

Slow breathing (in 4, out 6), box breathing, 4-7-8 breathing, the moving dot, the butterfly hug and 5-4-3-2-1
grounding, in English, Arabic, Spanish and French. It keeps the same limits as the website: slow speed only and
three short sets with rests. Nothing is recorded, and once installed it works with no internet connection.

It is smaller than the full website, which also has guided imagery exercises, a progress history and a screen
for therapist-led sessions.

## What is not known yet

- Samsung's documentation does not say how long an app installed through developer mode stays on the TV.
- The app has been tested in a desktop browser with keyboard arrows, not on a real television.
- Putting Calmtide in Samsung's public app store is a separate step that needs a seller account and Samsung's review.
