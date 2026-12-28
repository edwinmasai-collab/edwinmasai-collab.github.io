// MASSAI HUB - toleo la PC (Windows .exe) - PROGRAMU HALISI
// Edwin Brown Massai, Copyright (c) 2026. All rights reserved. Haters make us perfect
// Inafungua MASSAI HUB (https://edwinmasai-collab.github.io/) kwenye DIRISHA LAKE LENYEWE (Microsoft WebView2),
// bila kivinjari. Mifumo yote ya hub inahifadhiwa kwenye kompyuta (service workers) ili ifanye kazi hata bila mtandao.
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Win32;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("MASSAI HUB")]
[assembly: AssemblyDescription("MASSAI HUB - mifumo yote ya MASSAI mahali pamoja")]
[assembly: AssemblyCompany("Edwin Brown Massai")]
[assembly: AssemblyProduct("MASSAI HUB")]
[assembly: AssemblyCopyright("Edwin Brown Massai (c) 2026. All rights reserved. Haters make us perfect")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

static class Hub
{
    public const string NAME = "MASSAI HUB";
    public const string TITLE = "MASSAI HUB";
    public const string VERSION = "1.0.0";
    public const string HOST = "edwinmasai-collab.github.io";
    public static readonly string URL = "https://" + HOST + "/";
    public static string dataDir;
    public static CoreWebView2Environment env;
    static Process browser;

    [DllImport("user32.dll")] static extern IntPtr FindWindow(string cls, string title);
    [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
    [DllImport("user32.dll")] static extern bool ShowWindow(IntPtr h, int cmd);
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] static extern bool DeleteFile(string path);
    const string UNINST = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\MASSAI HUB";
    static string installDir, installedExe;

    [STAThread]
    static void Main(string[] args)
    {
        AppDomain.CurrentDomain.AssemblyResolve += (s, e) =>
        {
            string n = new AssemblyName(e.Name).Name + ".dll";
            using (Stream rs = Assembly.GetExecutingAssembly().GetManifestResourceStream("bin/" + n))
            {
                if (rs == null) return null;
                using (MemoryStream ms = new MemoryStream()) { rs.CopyTo(ms); return Assembly.Load(ms.ToArray()); }
            }
        };
        Run(args);
    }

    [MethodImpl(MethodImplOptions.NoInlining)]
    static void Run(string[] args)
    {
        bool first;
        Mutex mtx = new Mutex(true, "MASSAI_HUB_PC_SINGLE", out first);
        string la = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        dataDir = Path.Combine(la, NAME);
        installDir = Path.Combine(la, "Programs", NAME); installedExe = Path.Combine(installDir, NAME + ".exe");
        try { Directory.CreateDirectory(dataDir); } catch { }
        Application.EnableVisualStyles();
        if (args.Length > 0 && args[0] == "--uninstall") { Uninstall(first, args.Length > 1 && args[1] == "--quiet"); return; }
        // imefunguliwa kutoka Downloads/ZIP/Desktop: isakinishe (au isasishe) kwenye AppData\Local\Programs, kisha ifungue hiyo
        if (!SamePath(Application.ExecutablePath, installedExe))
        {
            if (!first) { Msg("MASSAI HUB iko wazi sasa hivi.\nIfunge kwanza, kisha fungua faili hili tena ili kuisakinisha / kuisasisha."); return; }
            bool had = File.Exists(installedExe);
            try
            {
                Directory.CreateDirectory(installDir);
                File.Copy(Application.ExecutablePath, installedExe, true);
                DeleteFile(installedExe + ":Zone.Identifier");
                Register(); Shortcuts(true);
                mtx.ReleaseMutex(); mtx.Dispose();
                Process.Start(new ProcessStartInfo(installedExe) { UseShellExecute = true, WorkingDirectory = installDir });
                return;
            }
            catch (Exception ex) { Msg((had ? "Imeshindwa kusasisha MASSAI HUB iliyosakinishwa" : "Imeshindwa kusakinisha MASSAI HUB") + " (" + ex.Message + ").\nItafunguka kutoka hapa ilipo."); }
        }
        if (!first)
        {
            IntPtr h = FindWindow(null, TITLE);
            if (h != IntPtr.Zero) { ShowWindow(h, 9); SetForegroundWindow(h); }
            return;
        }
        Application.SetCompatibleTextRenderingDefault(false);
        if (SamePath(Application.ExecutablePath, installedExe)) { Register(); Shortcuts(false); }

        try { CoreWebView2Environment.SetLoaderDllFolderPath(LoaderDir()); } catch { }
        string ver = "unknown";
        try { ver = CoreWebView2Environment.GetAvailableBrowserVersionString(); }
        catch (WebView2RuntimeNotFoundException) { ver = null; }
        catch { ver = "unknown"; }
        if (string.IsNullOrEmpty(ver))
        {
            Msg("Kompyuta hii haina Microsoft WebView2 Runtime, kwa hiyo MASSAI HUB itafunguka kwenye dirisha la kivinjari (Edge/Chrome).\n\n" +
                "Ili ipate dirisha lake halisi, sakinisha \"WebView2 Runtime\" kutoka tovuti ya Microsoft, kisha fungua MASSAI HUB tena.");
            if (LaunchBrowser()) Application.Run();
            GC.KeepAlive(mtx);
            return;
        }
        Application.Run(new MainForm(URL, true));
        GC.KeepAlive(mtx);
    }

    public static void Msg(string m) { MessageBox.Show(m, NAME, MessageBoxButtons.OK, MessageBoxIcon.Information); }
    public static void OpenExternal(string url) { try { Process.Start(new ProcessStartInfo(url) { UseShellExecute = true }); } catch { } }
    public static bool Inside(string u)
    {
        if (string.IsNullOrEmpty(u)) return true;
        if (u.StartsWith("about:") || u.StartsWith("data:") || u.StartsWith("blob:")) return true;
        try { Uri x = new Uri(u); return x.Host.Equals(HOST, StringComparison.OrdinalIgnoreCase) && (x.Scheme == "https" || x.Scheme == "http"); } catch { return false; }
    }

    public static async Task<CoreWebView2Environment> Env()
    {
        if (env != null) return env;
        string udf = Path.Combine(dataDir, "WebView2");
        CoreWebView2EnvironmentOptions op = new CoreWebView2EnvironmentOptions("--autoplay-policy=no-user-gesture-required --disable-features=Translate");
        env = await CoreWebView2Environment.CreateAsync(null, udf, op);
        return env;
    }

    static bool LaunchBrowser()
    {
        string pf86 = Environment.GetEnvironmentVariable("ProgramFiles(x86)") ?? "", pf = Environment.GetEnvironmentVariable("ProgramFiles") ?? "";
        string la = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        string[] c = { Path.Combine(pf86, @"Microsoft\Edge\Application\msedge.exe"), Path.Combine(pf, @"Microsoft\Edge\Application\msedge.exe"),
                       Path.Combine(pf, @"Google\Chrome\Application\chrome.exe"), Path.Combine(pf86, @"Google\Chrome\Application\chrome.exe"), Path.Combine(la, @"Google\Chrome\Application\chrome.exe") };
        string b = null; foreach (string p in c) if (File.Exists(p)) { b = p; break; }
        if (b == null) { OpenExternal(URL); return false; }
        string a = "--app=" + URL + " --user-data-dir=\"" + Path.Combine(dataDir, "Browser") + "\" --no-first-run --no-default-browser-check --start-maximized";
        try { browser = Process.Start(new ProcessStartInfo(b, a) { UseShellExecute = false }); } catch { OpenExternal(URL); return false; }
        System.Windows.Forms.Timer w = new System.Windows.Forms.Timer { Interval = 2000 };
        w.Tick += (s, e) => { try { if (browser.HasExited) { Application.Exit(); Environment.Exit(0); } } catch { } };
        w.Start(); return true;
    }

    static bool SamePath(string a, string b) { try { return string.Equals(Path.GetFullPath(a).TrimEnd('\\'), Path.GetFullPath(b).TrimEnd('\\'), StringComparison.OrdinalIgnoreCase); } catch { return false; } }

    static void Register()
    {
        try
        {
            using (RegistryKey k = Registry.CurrentUser.CreateSubKey(UNINST))
            {
                k.SetValue("DisplayName", TITLE);
                k.SetValue("DisplayIcon", installedExe + ",0");
                k.SetValue("DisplayVersion", VERSION);
                k.SetValue("Publisher", "Edwin Brown Massai");
                k.SetValue("InstallLocation", installDir);
                k.SetValue("UninstallString", "\"" + installedExe + "\" --uninstall");
                k.SetValue("QuietUninstallString", "\"" + installedExe + "\" --uninstall --quiet");
                k.SetValue("URLInfoAbout", URL);
                k.SetValue("HelpLink", "https://wa.me/255762083408");
                k.SetValue("Contact", "WhatsApp +255 762 083 408 | Call/SMS +255 711 509 830 | +255 502 256");
                k.SetValue("Comments", "MASSAI HUB - mifumo yote ya MASSAI mahali pamoja. Haters make us perfect");
                k.SetValue("NoModify", 1, RegistryValueKind.DWord);
                k.SetValue("NoRepair", 1, RegistryValueKind.DWord);
                try { k.SetValue("EstimatedSize", (int)(new FileInfo(installedExe).Length / 1024), RegistryValueKind.DWord); } catch { }
                if (k.GetValue("InstallDate") == null) k.SetValue("InstallDate", DateTime.Now.ToString("yyyyMMdd"));
            }
        }
        catch { }
    }

    static string DesktopLnk() { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), NAME + ".lnk"); }
    static string StartDir() { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), NAME); }
    static void Shortcuts(bool force)
    {
        try
        {
            string flag = Path.Combine(dataDir, "installed.txt");
            if (!force && File.Exists(flag) && File.ReadAllText(flag).Trim() == installedExe && File.Exists(DesktopLnk())) return;
            MakeShortcut(DesktopLnk(), installedExe);
            Directory.CreateDirectory(StartDir());
            MakeShortcut(Path.Combine(StartDir(), NAME + ".lnk"), installedExe);
            File.WriteAllText(flag, installedExe);
        }
        catch { }
    }

    static void Uninstall(bool first, bool quiet)
    {
        if (!first) { Msg("Funga MASSAI HUB kwanza, kisha jaribu kuiondoa tena."); return; }
        bool wipe = false;
        if (!quiet)
        {
            if (MessageBox.Show("Ondoa MASSAI HUB kwenye kompyuta hii?", NAME, MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes) return;
            DialogResult d = MessageBox.Show("Futa pia data za mifumo iliyohifadhiwa kwenye kompyuta hii (za offline)?\n\nYES - futa kila kitu\nNO - acha data zibaki (ukisakinisha tena zitarudi)", NAME, MessageBoxButtons.YesNoCancel, MessageBoxIcon.Warning);
            if (d == DialogResult.Cancel) return; wipe = d == DialogResult.Yes;
        }
        try { File.Delete(DesktopLnk()); } catch { }
        try { Directory.Delete(StartDir(), true); } catch { }
        try { Registry.CurrentUser.DeleteSubKeyTree(UNINST, false); } catch { }
        try { File.Delete(Path.Combine(dataDir, "installed.txt")); } catch { }
        string cmd = "/c ping 127.0.0.1 -n 3 > nul & rmdir /s /q \"" + installDir + "\"" + (wipe ? " & rmdir /s /q \"" + dataDir + "\"" : "");
        try { Process.Start(new ProcessStartInfo("cmd.exe", cmd) { CreateNoWindow = true, UseShellExecute = false, WindowStyle = ProcessWindowStyle.Hidden }); } catch { }
        if (!quiet) MessageBox.Show("MASSAI HUB imeondolewa." + (wipe ? "" : "\nData zako bado zimehifadhiwa."), NAME, MessageBoxButtons.OK, MessageBoxIcon.Information);
    }

    static void MakeShortcut(string lnk, string target)
    {
        Type t = Type.GetTypeFromProgID("WScript.Shell"); if (t == null) return;
        object sh = Activator.CreateInstance(t);
        object s = t.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, sh, new object[] { lnk });
        Type st = s.GetType();
        st.InvokeMember("TargetPath", BindingFlags.SetProperty, null, s, new object[] { target });
        st.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, s, new object[] { Path.GetDirectoryName(target) });
        st.InvokeMember("IconLocation", BindingFlags.SetProperty, null, s, new object[] { target + ",0" });
        st.InvokeMember("Description", BindingFlags.SetProperty, null, s, new object[] { "MASSAI HUB - Edwin Brown Massai" });
        st.InvokeMember("Save", BindingFlags.InvokeMethod, null, s, null);
    }

    public static string LoaderDir()
    {
        string arch = RuntimeInformation.ProcessArchitecture == Architecture.Arm64 ? "arm64" : Environment.Is64BitProcess ? "x64" : "x86";
        string dir = Path.Combine(dataDir, "bin", arch);
        try
        {
            Directory.CreateDirectory(dir);
            string f = Path.Combine(dir, "WebView2Loader.dll");
            using (Stream rs = Assembly.GetExecutingAssembly().GetManifestResourceStream("bin/" + arch + "/WebView2Loader.dll"))
            {
                if (rs != null && (!File.Exists(f) || new FileInfo(f).Length != rs.Length))
                    using (FileStream fs = File.Create(f)) rs.CopyTo(fs);
            }
        }
        catch { }
        return dir;
    }

    public static string OfflinePage()
    {
        return "<!doctype html><html><head><meta charset='utf-8'><title>MASSAI HUB</title><style>body{margin:0;height:100vh;display:grid;place-items:center;background:radial-gradient(circle at 30% 20%,#1e3a8a,#060a1a 70%);color:#fff;font-family:Segoe UI,Arial,sans-serif;text-align:center}" +
               ".c{max-width:560px;padding:30px}h1{margin:.2em 0;font-size:34px;letter-spacing:.06em;background:linear-gradient(90deg,#facc15,#ec4899,#22c55e,#3b82f6);-webkit-background-clip:text;color:transparent}p{color:#cbd5e1;line-height:1.6}" +
               "button{margin-top:14px;padding:13px 26px;border:0;border-radius:999px;font-weight:800;font-size:15px;background:linear-gradient(90deg,#facc15,#f97316);color:#1a1200;cursor:pointer}small{display:block;margin-top:26px;color:#64748b}</style></head>" +
               "<body><div class='c'><div style='font-size:60px'>📴</div><h1>MASSAI HUB</h1><p><b>Hakuna mtandao.</b><br>Mara ya kwanza MASSAI HUB inahitaji mtandao ili kupakua mifumo. Ukishaunganishwa, bofya <b>UPDATE HUB</b> ndani ya hub ili mifumo yote ihifadhiwe na ifanye kazi hata bila mtandao.</p>" +
               "<button onclick=\"location.href='" + URL + "'\">↻ JARIBU TENA</button><small>Edwin Brown Massai © 2026 · HATERS MAKE US PERFECT<br>WhatsApp +255 762 083 408 · Call/SMS +255 711 509 830 · +255 502 256</small></div></body></html>";
    }
}

// ------------------------------------------------------------------ dirisha la programu
class MainForm : Form
{
    readonly WebView2 wv = new WebView2();
    readonly ToolStrip bar = new ToolStrip();
    readonly ToolStripButton bBack, bFwd, bHome, bReload, bFull;
    readonly ToolStripLabel lTitle;
    readonly string startUrl; readonly bool isMain;
    FormWindowState lastState; FormBorderStyle lastBorder; Rectangle lastBounds; bool full;
    public CoreWebView2 Core { get { return wv.CoreWebView2; } }

    public MainForm(string url, bool main)
    {
        startUrl = url; isMain = main;
        Text = Hub.TITLE;
        try { using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("icon.ico")) Icon = new Icon(s); } catch { try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { } }
        BackColor = Color.FromArgb(6, 10, 26);
        MinimumSize = new Size(820, 560);
        Size = main ? new Size(1400, 880) : new Size(1100, 760);
        StartPosition = main ? FormStartPosition.CenterScreen : FormStartPosition.WindowsDefaultLocation;
        if (main) WindowState = FormWindowState.Maximized;

        bar.GripStyle = ToolStripGripStyle.Hidden; bar.Dock = DockStyle.Top; bar.Padding = new Padding(6, 3, 6, 3);
        bar.BackColor = Color.FromArgb(10, 15, 44); bar.ForeColor = Color.White; bar.RenderMode = ToolStripRenderMode.System;
        bar.Font = new Font("Segoe UI", 10f, FontStyle.Bold);
        bBack = Btn("◀", "Rudi nyuma (Alt+←)", (s, e) => { if (Core != null && Core.CanGoBack) Core.GoBack(); });
        bFwd = Btn("▶", "Mbele (Alt+→)", (s, e) => { if (Core != null && Core.CanGoForward) Core.GoForward(); });
        bHome = Btn("🏠 HUB", "Rudi MASSAI HUB (Alt+Home)", (s, e) => Go(Hub.URL));
        bReload = Btn("↻", "Pakia upya (F5)", (s, e) => { if (Core != null) Core.Reload(); });
        bFull = Btn("⛶", "Skrini nzima (F11)", (s, e) => SetFull(!full));
        lTitle = new ToolStripLabel("MASSAI HUB") { ForeColor = Color.FromArgb(250, 204, 21), Margin = new Padding(12, 0, 0, 0) };
        ToolStripLabel own = new ToolStripLabel("Edwin Brown Massai © 2026") { Alignment = ToolStripItemAlignment.Right, ForeColor = Color.FromArgb(148, 163, 184), Font = new Font("Segoe UI", 8.5f) };
        bar.Items.AddRange(new ToolStripItem[] { bBack, bFwd, bHome, bReload, new ToolStripSeparator(), lTitle, own, bFull });
        bFull.Alignment = ToolStripItemAlignment.Right;

        wv.Dock = DockStyle.Fill;
        wv.DefaultBackgroundColor = Color.FromArgb(6, 10, 26);
        Controls.Add(wv); Controls.Add(bar);
        KeyPreview = true;
        KeyDown += (s, e) =>
        {
            if (e.KeyCode == Keys.F11) { SetFull(!full); e.Handled = true; }
            else if (e.KeyCode == Keys.F5 && Core != null) { Core.Reload(); e.Handled = true; }
        };
        Load += async (s, e) =>
        {
            try
            {
                await wv.EnsureCoreWebView2Async(await Hub.Env());
                Setup(Core);
                if (startUrl != null) Go(startUrl);
            }
            catch (Exception ex)
            {
                Hub.Msg("MASSAI HUB imeshindwa kufungua dirisha lake:\n" + ex.Message);
                if (isMain) { Hub.OpenExternal(Hub.URL); Close(); }
            }
        };
    }

    ToolStripButton Btn(string t, string tip, EventHandler click)
    {
        ToolStripButton b = new ToolStripButton(t) { ToolTipText = tip, ForeColor = Color.White, DisplayStyle = ToolStripItemDisplayStyle.Text, Margin = new Padding(2, 0, 2, 0) };
        b.Click += click; return b;
    }
    void Go(string u) { try { if (Core != null) Core.Navigate(u); } catch { } }

    bool ready;
    void Setup(CoreWebView2 c)
    {
        if (ready || c == null) return; ready = true;
        c.Settings.AreDevToolsEnabled = false;
        c.Settings.IsStatusBarEnabled = false;
        c.Settings.IsGeneralAutofillEnabled = true;
        c.Settings.IsPasswordAutosaveEnabled = false;
        c.PermissionRequested += (o, a) => { a.State = CoreWebView2PermissionState.Allow; };   // maikrofoni, kamera (scanner, transcriber, spy...)
        c.NavigationStarting += (o, a) =>
        {
            if (Hub.Inside(a.Uri)) return;
            a.Cancel = true; Hub.OpenExternal(a.Uri);                    // WhatsApp, SMS, GitHub (APK) na tovuti nyingine zinafunguka nje
        };
        c.NewWindowRequested += async (o, a) =>
        {
            if (!Hub.Inside(a.Uri)) { a.Handled = true; Hub.OpenExternal(a.Uri); return; }
            CoreWebView2Deferral d = a.GetDeferral();
            try
            {   // PDF/hakiki/chapa za mifumo zinafunguka kwenye dirisha jipya la MASSAI HUB
                MainForm f = new MainForm(null, false); f.Show();
                await f.wv.EnsureCoreWebView2Async(await Hub.Env());
                f.Setup(f.Core);
                a.NewWindow = f.Core; a.Handled = true;
            }
            catch { a.Handled = true; Go(a.Uri); }
            finally { d.Complete(); }
        };
        c.NavigationCompleted += (o, a) =>
        {
            Nav();
            if (!a.IsSuccess && a.WebErrorStatus != CoreWebView2WebErrorStatus.OperationCanceled && a.WebErrorStatus != CoreWebView2WebErrorStatus.Unknown)
                try { c.NavigateToString(Hub.OfflinePage()); } catch { }
        };
        c.HistoryChanged += (o, a) => Nav();
        c.SourceChanged += (o, a) => Nav();
        c.DocumentTitleChanged += (o, a) => Nav();
        c.ContainsFullScreenElementChanged += (o, a) => SetFull(c.ContainsFullScreenElement);
        c.WindowCloseRequested += (o, a) => Close();
    }

    void Nav()
    {
        try
        {
            CoreWebView2 c = Core; if (c == null) return;
            bBack.Enabled = c.CanGoBack; bFwd.Enabled = c.CanGoForward;
            string t = c.DocumentTitle ?? ""; if (t.StartsWith("http") || t.StartsWith("data:")) t = "";
            lTitle.Text = string.IsNullOrEmpty(t) ? "MASSAI HUB" : (t.Length > 80 ? t.Substring(0, 80) + "…" : t);
            Text = isMain ? Hub.TITLE : (string.IsNullOrEmpty(t) ? Hub.TITLE : t + " — " + Hub.TITLE);
        }
        catch { }
    }

    protected override bool ProcessCmdKey(ref Message msg, Keys k)
    {
        if (k == (Keys.Alt | Keys.Left) && Core != null && Core.CanGoBack) { Core.GoBack(); return true; }
        if (k == (Keys.Alt | Keys.Right) && Core != null && Core.CanGoForward) { Core.GoForward(); return true; }
        if (k == (Keys.Alt | Keys.Home)) { Go(Hub.URL); return true; }
        if (k == Keys.F11) { SetFull(!full); return true; }
        return base.ProcessCmdKey(ref msg, k);
    }

    void SetFull(bool on)
    {
        if (on == full) return; full = on;
        if (on)
        {
            lastState = WindowState; lastBorder = FormBorderStyle; lastBounds = Bounds;
            bar.Visible = false; FormBorderStyle = FormBorderStyle.None; WindowState = FormWindowState.Normal;
            Bounds = Screen.FromControl(this).Bounds; TopMost = true;
        }
        else
        {
            TopMost = false; FormBorderStyle = lastBorder; Bounds = lastBounds; WindowState = lastState; bar.Visible = true;
        }
    }

    protected override void OnFormClosed(FormClosedEventArgs e)
    {
        base.OnFormClosed(e);
        if (isMain) { Application.Exit(); Environment.Exit(0); }
    }
}
