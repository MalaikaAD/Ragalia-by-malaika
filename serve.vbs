' ultra-simple VBScript HTTP server for static files
Const PORT = 8000
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
Set tcp = CreateObject("MSWinsock.Winsock")
tcp.LocalPort = PORT
tcp.Listen
WScript.Echo "Server running at http://localhost:" & PORT & "/ (Ctrl-C to stop)"
Do While True
    tcp.Accept
    req = tcp.ReceiveData
    If InStr(req,"GET ") Then
        path = Mid(req, InStr(req,"GET ")+4, InStr(req,"HTTP")-InStr(req,"GET ")-5)
        path = Replace(path,"/","\")
        If path = "\" Then path = "\index.html"
        file = fso.BuildPath(fso.GetAbsolutePathName("."),path)
        If fso.FileExists(file) Then
            ext = fso.GetExtensionName(file)
            If ext = "css" Then mime = "text/css" ElseIf ext = "js" Then mime = "application/javascript" ElseIf ext = "png" Then mime = "image/png" ElseIf ext = "jpg" or ext = "jfif" Then mime = "image/jpeg" Else mime = "text/html"
            txt = fso.OpenTextFile(file,1).ReadAll
            tcp.SendData "HTTP/1.1 200 OK" & vbCrLf & "Content-Type: " & mime & vbCrLf & vbCrLf & txt
        Else
            tcp.SendData "HTTP/1.1 404 Not Found" & vbCrLf & vbCrLf & "404"
        End If
    End If
    tcp.Close
Loop