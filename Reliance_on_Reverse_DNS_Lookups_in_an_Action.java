package com.example.vulnerable.network;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.net.InetAddress;

/**
 * Vulnerable Servlet demonstrating
 * Reliance on Reverse DNS Lookups in an Action
 */
@WebServlet("/internal")
public class InternalAccessServlet extends HttpServlet {

    private static final String TRUSTED_DOMAIN = ".trusted.internal";

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html");
        PrintWriter out = response.getWriter();

        // Get client IP address
        String clientIp = request.getRemoteAddr();

        // VULNERABILITY:
        // Reverse DNS lookup used for authorization decision
        InetAddress address = InetAddress.getByName(clientIp);
        String hostName = address.getHostName();

        if (hostName.endsWith(TRUSTED_DOMAIN)) {
            out.println("<html><body>");
            out.println("<h1>Internal System</h1>");
            out.println("<p>Access granted based on reverse DNS.</p>");
            out.println("<p>Client host: " + hostName + "</p>");
            out.println("</body></html>");
        } else {
            response.setStatus(HttpServletResponse.SC_FORBIDDEN);

            out.println("<html><body>");
            out.println("<h1>403 Forbidden</h1>");
            out.println("<p>Access denied.</p>");
            out.println("<p>Untrusted host: " + hostName + "</p>");
            out.println("</body></html>");
        }
    }
}
