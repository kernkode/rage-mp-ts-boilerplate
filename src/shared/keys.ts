enum VirtualKeyCodes {
    // Botones del mouse
    VK_LBUTTON = 0x01,      // Botón izquierdo del mouse
    VK_RBUTTON = 0x02,      // Botón derecho del mouse
    VK_CANCEL = 0x03,       // Procesamiento de interrupción de control
    VK_MBUTTON = 0x04,      // Botón central del mouse
    VK_XBUTTON1 = 0x05,     // Botón del mouse X1
    VK_XBUTTON2 = 0x06,     // Botón del mouse X2

    // Teclas de control básicas
    VK_BACK = 0x08,         // Tecla de retroceso
    VK_TAB = 0x09,          // Tecla de tabulación
    VK_CLEAR = 0x0C,        // Borrar clave
    VK_RETURN = 0x0D,       // Tecla Enter

    // Teclas modificadoras
    VK_SHIFT = 0x10,        // Tecla de mayúsculas
    VK_CONTROL = 0x11,      // Tecla Ctrl
    VK_MENU = 0x12,         // Tecla ALT
    VK_PAUSE = 0x13,        // Tecla Pause
    VK_CAPITAL = 0x14,      // Tecla Caps Lock

    // Teclas de modo IME
    VK_KANA = 0x15,         // Modo Kana de IME
    VK_HANGUL = 0x15,       // Modo Hangul de IME (mismo valor que VK_KANA)
    VK_IME_ON = 0x16,       // IME activado
    VK_JUNJA = 0x17,        // Modo Junja de IME
    VK_FINAL = 0x18,        // Modo final de IME
    VK_HANJA = 0x19,        // Modo IME Hanja
    VK_KANJI = 0x19,        // Modo Kanji de IME (mismo valor que VK_HANJA)
    VK_IME_OFF = 0x1A,      // IME desactivado

    // Teclas especiales
    VK_ESCAPE = 0x1B,       // Tecla ESC
    VK_CONVERT = 0x1C,      // Conversión de IME
    VK_NONCONVERT = 0x1D,   // IME nonconvert
    VK_ACCEPT = 0x1E,       // Aceptación de IME
    VK_MODECHANGE = 0x1F,   // Solicitud de cambio del modo IME

    // Teclas de navegación
    VK_SPACE = 0x20,        // Tecla de barra espaciadora
    VK_PRIOR = 0x21,        // Tecla Page Up
    VK_NEXT = 0x22,         // Tecla Page Down
    VK_END = 0x23,          // Tecla End
    VK_HOME = 0x24,         // Tecla Home
    VK_LEFT = 0x25,         // Tecla de flecha izquierda
    VK_UP = 0x26,           // Tecla de flecha arriba
    VK_RIGHT = 0x27,        // Tecla de flecha derecha
    VK_DOWN = 0x28,         // Tecla de flecha abajo

    // Teclas de función del sistema
    VK_SELECT = 0x29,       // Tecla Select
    VK_PRINT = 0x2A,        // Tecla Print
    VK_EXECUTE = 0x2B,      // Tecla Execute
    VK_SNAPSHOT = 0x2C,     // Tecla Print Screen
    VK_INSERT = 0x2D,       // Tecla Insert
    VK_DELETE = 0x2E,       // Tecla Delete
    VK_HELP = 0x2F,         // Tecla Help

    // Teclas numéricas (0-9)
    VK_0 = 0x30,            // Tecla 0
    VK_1 = 0x31,            // Tecla 1
    VK_2 = 0x32,            // Tecla 2
    VK_3 = 0x33,            // Tecla 3
    VK_4 = 0x34,            // Tecla 4
    VK_5 = 0x35,            // Tecla 5
    VK_6 = 0x36,            // Tecla 6
    VK_7 = 0x37,            // Tecla 7
    VK_8 = 0x38,            // Tecla 8
    VK_9 = 0x39,            // Tecla 9

    // Teclas alfabéticas (A-Z)
    VK_A = 0x41,            // Tecla A
    VK_B = 0x42,            // Tecla B
    VK_C = 0x43,            // Tecla C
    VK_D = 0x44,            // Tecla D
    VK_E = 0x45,            // Tecla E
    VK_F = 0x46,            // Tecla F
    VK_G = 0x47,            // Tecla G
    VK_H = 0x48,            // Tecla H
    VK_I = 0x49,            // Tecla I
    VK_J = 0x4A,            // Tecla J
    VK_K = 0x4B,            // Tecla K
    VK_L = 0x4C,            // Tecla L
    VK_M = 0x4D,            // Tecla M
    VK_N = 0x4E,            // Tecla N
    VK_O = 0x4F,            // Tecla O
    VK_P = 0x50,            // Tecla P
    VK_Q = 0x51,            // Tecla Q
    VK_R = 0x52,            // Tecla R
    VK_S = 0x53,            // Tecla S
    VK_T = 0x54,            // Tecla T
    VK_U = 0x55,            // Tecla U
    VK_V = 0x56,            // Tecla V
    VK_W = 0x57,            // Tecla W
    VK_X = 0x58,            // Tecla X
    VK_Y = 0x59,            // Tecla Y
    VK_Z = 0x5A,            // Tecla Z

    // Teclas de Windows
    VK_LWIN = 0x5B,         // Tecla izquierda del logotipo de Windows
    VK_RWIN = 0x5C,         // Tecla derecha del logotipo de Windows
    VK_APPS = 0x5D,         // Tecla de menú contextual

    VK_SLEEP = 0x5F,        // Tecla de suspensión del equipo

    // Teclado numérico
    VK_NUMPAD0 = 0x60,      // Teclado numérico 0
    VK_NUMPAD1 = 0x61,      // Teclado numérico 1
    VK_NUMPAD2 = 0x62,      // Teclado numérico 2
    VK_NUMPAD3 = 0x63,      // Teclado numérico 3
    VK_NUMPAD4 = 0x64,      // Teclado numérico 4
    VK_NUMPAD5 = 0x65,      // Teclado numérico 5
    VK_NUMPAD6 = 0x66,      // Teclado numérico 6
    VK_NUMPAD7 = 0x67,      // Teclado numérico 7
    VK_NUMPAD8 = 0x68,      // Teclado numérico 8
    VK_NUMPAD9 = 0x69,      // Teclado numérico 9

    // Operadores del teclado numérico
    VK_MULTIPLY = 0x6A,     // Tecla multiplicar (*)
    VK_ADD = 0x6B,          // Tecla sumar (+)
    VK_SEPARATOR = 0x6C,    // Tecla separadora
    VK_SUBTRACT = 0x6D,     // Tecla restar (-)
    VK_DECIMAL = 0x6E,      // Tecla decimal (.)
    VK_DIVIDE = 0x6F,       // Tecla dividir (/)

    // Teclas de función (F1-F24)
    VK_F1 = 0x70,           // Tecla F1
    VK_F2 = 0x71,           // Tecla F2
    VK_F3 = 0x72,           // Tecla F3
    VK_F4 = 0x73,           // Tecla F4
    VK_F5 = 0x74,           // Tecla F5
    VK_F6 = 0x75,           // Tecla F6
    VK_F7 = 0x76,           // Tecla F7
    VK_F8 = 0x77,           // Tecla F8
    VK_F9 = 0x78,           // Tecla F9
    VK_F10 = 0x79,          // Tecla F10
    VK_F11 = 0x7A,          // Tecla F11
    VK_F12 = 0x7B,          // Tecla F12
    VK_F13 = 0x7C,          // Tecla F13
    VK_F14 = 0x7D,          // Tecla F14
    VK_F15 = 0x7E,          // Tecla F15
    VK_F16 = 0x7F,          // Tecla F16
    VK_F17 = 0x80,          // Tecla F17
    VK_F18 = 0x81,          // Tecla F18
    VK_F19 = 0x82,          // Tecla F19
    VK_F20 = 0x83,          // Tecla F20
    VK_F21 = 0x84,          // Tecla F21
    VK_F22 = 0x85,          // Tecla F22
    VK_F23 = 0x86,          // Tecla F23
    VK_F24 = 0x87,          // Tecla F24

    // Teclas de bloqueo
    VK_NUMLOCK = 0x90,      // Tecla Num Lock
    VK_SCROLL = 0x91,       // Tecla Scroll Lock

    // Teclas modificadoras específicas (izquierda/derecha)
    VK_LSHIFT = 0xA0,       // Tecla Shift izquierda
    VK_RSHIFT = 0xA1,       // Tecla Shift derecha
    VK_LCONTROL = 0xA2,     // Tecla Ctrl izquierda
    VK_RCONTROL = 0xA3,     // Tecla Ctrl derecha
    VK_LMENU = 0xA4,        // Tecla Alt izquierda
    VK_RMENU = 0xA5,        // Tecla Alt derecha

    // Teclas del navegador
    VK_BROWSER_BACK = 0xA6,       // Botón Atrás del navegador
    VK_BROWSER_FORWARD = 0xA7,    // Botón Adelante del navegador
    VK_BROWSER_REFRESH = 0xA8,    // Botón Actualizar del navegador
    VK_BROWSER_STOP = 0xA9,       // Botón Detener del navegador
    VK_BROWSER_SEARCH = 0xAA,     // Botón Buscar del navegador
    VK_BROWSER_FAVORITES = 0xAB,  // Botón Favoritos del navegador
    VK_BROWSER_HOME = 0xAC,       // Botón Inicio del navegador

    // Teclas de volumen y multimedia
    VK_VOLUME_MUTE = 0xAD,        // Tecla Silenciar
    VK_VOLUME_DOWN = 0xAE,        // Tecla Bajar volumen
    VK_VOLUME_UP = 0xAF,          // Tecla Subir volumen
    VK_MEDIA_NEXT_TRACK = 0xB0,   // Tecla Siguiente pista
    VK_MEDIA_PREV_TRACK = 0xB1,   // Tecla Pista anterior
    VK_MEDIA_STOP = 0xB2,         // Tecla Detener multimedia
    VK_MEDIA_PLAY_PAUSE = 0xB3,   // Tecla Reproducir/Pausar

    // Teclas de lanzamiento de aplicaciones
    VK_LAUNCH_MAIL = 0xB4,        // Lanzar aplicación de correo
    VK_LAUNCH_MEDIA_SELECT = 0xB5, // Seleccionar aplicación multimedia
    VK_LAUNCH_APP1 = 0xB6,        // Lanzar aplicación 1
    VK_LAUNCH_APP2 = 0xB7,        // Lanzar aplicación 2

    // Teclas OEM (específicas del fabricante)
    VK_OEM_1 = 0xBA,        // Tecla ; : (punto y coma, dos puntos)
    VK_OEM_PLUS = 0xBB,     // Tecla = + (igual, más)
    VK_OEM_COMMA = 0xBC,    // Tecla , < (coma, menor que)
    VK_OEM_MINUS = 0xBD,    // Tecla - _ (guión, subrayado)
    VK_OEM_PERIOD = 0xBE,   // Tecla . > (punto, mayor que)
    VK_OEM_2 = 0xBF,        // Tecla / ? (barra, interrogación)
    VK_OEM_3 = 0xC0,        // Tecla ` ~ (acento grave, tilde)
    VK_OEM_4 = 0xDB,        // Tecla [ { (corchete izquierdo)
    VK_OEM_5 = 0xDC,        // Tecla \ | (barra inversa, pipe)
    VK_OEM_6 = 0xDD,        // Tecla ] } (corchete derecho)
    VK_OEM_7 = 0xDE,        // Tecla ' " (apóstrofe, comillas)
    VK_OEM_8 = 0xDF,        // Tecla específica del teclado
    VK_OEM_102 = 0xE2,      // Tecla \ | para teclado ISO europeo

    // Teclas especiales del sistema
    VK_PROCESSKEY = 0xE5,   // Tecla de proceso IME
    VK_PACKET = 0xE7,       // Usado para caracteres Unicode
    VK_ATTN = 0xF6,         // Tecla Attn
    VK_CRSEL = 0xF7,        // Tecla CrSel
    VK_EXSEL = 0xF8,        // Tecla ExSel
    VK_EREOF = 0xF9,        // Tecla Borrar EOF
    VK_PLAY = 0xFA,         // Tecla Play
    VK_ZOOM = 0xFB,         // Tecla Zoom
    VK_NONAME = 0xFC,       // Reservado
    VK_PA1 = 0xFD,          // Tecla PA1
    VK_OEM_CLEAR = 0xFE     // Tecla Borrar OEM
}

export default VirtualKeyCodes;