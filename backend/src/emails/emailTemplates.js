export function createWelcomeEmailTemplate(name, clientURL) {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Botilla</title>
    <style>
      @keyframes glow {
        0% { box-shadow: 0 0 5px #00d4ff; }
        50% { box-shadow: 0 0 20px #00d4ff, 0 0 30px #00d4ff; }
        100% { box-shadow: 0 0 5px #00d4ff; }
      }
      .futuristic-btn {
        animation: glow 2s infinite;
      }
    </style>
  </head>
  <body style="font-family: 'Arial', sans-serif; line-height: 1.6; color: #e0e0e0; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%);">
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center; border-radius: 20px 20px 0 0; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
      <img src="https://img.freepik.com/free-psd/speech-bubble-chat-talk-communication-icon-3d-background-illustration_56104-2408.jpg?semt=ais_incoming&w=740&q=80" alt="Messenger Logo" style="width: 120px; height: auto; margin-bottom: 20px; filter: brightness(0) invert(1);">
      <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: 700; text-shadow: 0 0 10px #00d4ff;">Welcome to Botilla!</h1>
      <p style="color: #b0b0b0; font-size: 16px; margin-top: 10px;">Enter the Future of Communication</p>
    </div>
    <div style="background: rgba(255,255,255,0.05); padding: 40px; border-radius: 0 0 20px 20px; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1);">
      <p style="font-size: 20px; color: #00d4ff;"><strong>Hello ${name},</strong></p>
      <p style="font-size: 16px;">Embark on a revolutionary messaging experience! Botilla harnesses cutting-edge technology to connect you instantly with your network across the digital universe.</p>

      <div style="background: rgba(0,212,255,0.1); padding: 30px; border-radius: 15px; margin: 30px 0; border-left: 5px solid #00d4ff; box-shadow: inset 0 0 20px rgba(0,212,255,0.2);">
        <p style="font-size: 18px; margin: 0 0 20px 0; color: #ffffff;"><strong>Launch Sequence Initiated:</strong></p>
        <ul style="padding-left: 20px; margin: 0; list-style: none;">
          <li style="margin-bottom: 15px; color: #e0e0e0;">🚀 Configure your holographic avatar</li>
          <li style="margin-bottom: 15px; color: #e0e0e0;">🌐 Discover quantum contacts</li>
          <li style="margin-bottom: 15px; color: #e0e0e0;">💬 Initiate neural conversations</li>
          <li style="margin-bottom: 0; color: #e0e0e0;">📡 Transmit multimedia across dimensions</li>
        </ul>
      </div>

      <div style="text-align: center; margin: 40px 0;">
        <a href="${clientURL}" class="futuristic-btn" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 50px; font-weight: 600; display: inline-block; font-size: 18px; border: 2px solid #00d4ff;">Activate Botilla</a>
      </div>

      <p style="margin-bottom: 10px; font-size: 16px;">Need assistance navigating the interface? Our AI support is always online.</p>
      <p style="margin-top: 0; font-size: 16px;">Happy communicating in the future!</p>

      <p style="margin-top: 30px; margin-bottom: 0; color: #b0b0b0;">Regards,<br>The Botilla Quantum Team</p>
    </div>

    <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
      <p>© 2025 Botilla. All rights reserved. | Powered by Advanced AI</p>
      <p>
        <a href="#" style="color: #00d4ff; text-decoration: none; margin: 0 10px;">Privacy Protocol</a>
        <a href="#" style="color: #00d4ff; text-decoration: none; margin: 0 10px;">Terms of Service</a>
        <a href="#" style="color: #00d4ff; text-decoration: none; margin: 0 10px;">Contact Nexus</a>
      </p>
    </div>
  </body>
  </html>
  `;
}
