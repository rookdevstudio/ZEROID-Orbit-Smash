using System;
using System.IO;
using System.Diagnostics;
using System.Windows.Forms;
using System.Reflection;
[assembly: AssemblyTitle("ZEROID Orbit Smash V1")]
[assembly: AssemblyProduct("ZEROID Orbit Smash")]
[assembly: AssemblyCompany("rookdevstudio")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]
class Orbit {
 [STAThread] static int Main(string[] args){
  string baseDir=AppDomain.CurrentDomain.BaseDirectory;
  string html=Path.Combine(baseDir,"OrbitSmash.html");
  if(!File.Exists(html)||!File.Exists(Path.Combine(baseDir,"Play.js"))||!File.Exists(Path.Combine(baseDir,"Orbit.css"))||!Directory.Exists(Path.Combine(baseDir,"Media"))){
    MessageBox.Show("Extract the full ZEROID folder before starting.","Orbit Smash");return 1;
  }
  string[] dirs={Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData)};
  string app=null;
  foreach(string rel in new[]{@"Microsoft\Edge\Application\msedge.exe",@"Google\Chrome\Application\chrome.exe"}){
    foreach(string dir in dirs){string f=Path.Combine(dir,rel); if(File.Exists(f)){app=f;break;}}
    if(app!=null)break;
  }
  if(args.Length>0 && args[0]=="--check")return app==null?2:0;
  try {
   if(app==null)Process.Start(new ProcessStartInfo(html){UseShellExecute=true});
   else{
    int h=Math.Max(500,Math.Min(960,Screen.PrimaryScreen.WorkingArea.Height-55));
    int w=Math.Max(480,(h-36)*9/16);
    Process.Start(new ProcessStartInfo(app,"--app=\""+new Uri(html).AbsoluteUri+(args.Length>0 && args[0]=="--auto"?"#auto":"")+"\" --window-size="+w+","+h){UseShellExecute=false,WorkingDirectory=baseDir});
   }
   return 0;
  }catch(Exception err){MessageBox.Show(err.Message+"\nOpen OrbitSmash.html in Edge or Chrome.","Orbit Smash");return 1;}
 }
}

