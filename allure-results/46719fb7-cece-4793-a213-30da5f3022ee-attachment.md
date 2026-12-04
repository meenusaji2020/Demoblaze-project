# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: productpurchase.spec.js >>  Login with valid credentials -> Logout 
- Location: tests\productpurchase.spec.js:66:6

# Error details

```
Error: toHaveText can be only used with Locator object, was called with _Page <ref *1> _Page {
  _events: [Object: null prototype] {
    close: [Function: bound _handle] { listener: [Function (anonymous)] },
    crash: [Function: bound _handle] { listener: [Function (anonymous)] }
  },
  _eventsCount: 2,
  _maxListeners: 0,
  _pendingHandlers: Map(0) {},
  on: [Function: addListener],
  off: [Function: removeListener],
  _objects: Map(4) {
    'frame@19e234bf5d9be93d2a0be6732ec2046c' => _Frame {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@19e234bf5d9be93d2a0be6732ec2046c',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.demoblaze.com/index.html',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *1],
      webmcp: [WebMCP2]
    },
    'request@0be53a8ce2a922cd070657c91edb9c6e' => _Request {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Request',
      _guid: 'request@0be53a8ce2a922cd070657c91edb9c6e',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _redirectedFrom: null,
      _redirectedTo: null,
      _failureText: null,
      _response: [_Response],
      _provisionalHeaders: [_RawHeaders],
      _actualHeadersPromise: undefined,
      _timing: [Object],
      _fallbackOverrides: {}
    },
    'request@c4ee3d11b5ceda2bd90576d5e90f5de8' => _Request {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Request',
      _guid: 'request@c4ee3d11b5ceda2bd90576d5e90f5de8',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _redirectedFrom: null,
      _redirectedTo: null,
      _failureText: null,
      _response: [_Response],
      _provisionalHeaders: [_RawHeaders],
      _actualHeadersPromise: undefined,
      _timing: [Object],
      _fallbackOverrides: {}
    },
    'request@7a9db0492af6b8c33a0041efab283264' => _Request {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Request',
      _guid: 'request@7a9db0492af6b8c33a0041efab283264',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _redirectedFrom: null,
      _redirectedTo: null,
      _failureText: null,
      _response: [_Response],
      _provisionalHeaders: [_RawHeaders],
      _actualHeadersPromise: undefined,
      _timing: [Object],
      _fallbackOverrides: {}
    }
  },
  _eventToSubscriptionMapping: Map(8) {
    'console' => 'console',
    'dialog' => 'dialog',
    'dialogclosed' => 'dialogClosed',
    'request' => 'request',
    'response' => 'response',
    'requestfinished' => 'requestFinished',
    'requestfailed' => 'requestFailed',
    'filechooser' => 'fileChooser'
  },
  _wasCollected: false,
  _connection: <ref *2> Connection {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(23) {
      '' => [Root],
      'browser-type@636690436b0770f57d2c0509f7f82e33' => [BrowserType2],
      'browser-type@1d4ebe509912c4b7c3be42d26940d5b2' => [BrowserType2],
      'browser-type@6e01458c2dfc8f2690cc933a4195915e' => [BrowserType2],
      'android@08ce26dacd9cf3f084e721a0ec292965' => [Android2],
      'electron@aceb5121fd31b8de6fae7f841bc87ba8' => [Electron2],
      'localUtils' => [LocalUtils],
      'Playwright' => [Playwright2],
      'browser@ebe85692b5e575314ae8cbee7c8acc1a' => [Browser2],
      'debugger@cbdc691fdbf05067222e2577ebdf907b' => [Debugger2],
      'tracing@4a6fe6d1412158cb39e2db37812f42ee' => [Tracing2],
      'request-context@606d3afb98af0b6712495e81d7b3b517' => [APIRequestContext2],
      'tracing@bdfade0ae289abb755285bd0c718fbda' => [Tracing2],
      'browser-context@a4f57d3bfb8d78b0842db4bca1b7d830' => [_BrowserContext],
      'frame@19e234bf5d9be93d2a0be6732ec2046c' => [_Frame],
      'artifact@833f0dc44ffda16b775a6e819dbadc61' => [Artifact2],
      'page@70f4276831a893f48bc365fc3c6363c1' => [Circular *1],
      'request@0be53a8ce2a922cd070657c91edb9c6e' => [_Request],
      'response@013777d237eb4e996b9d790bda19fb4b' => [_Response],
      'request@c4ee3d11b5ceda2bd90576d5e90f5de8' => [_Request],
      'response@8bd438497e18157880e314eccecb86ac' => [_Response],
      'request@7a9db0492af6b8c33a0041efab283264' => [_Request],
      'response@ff93cd4b7758f6dc85b535df884557db' => [_Response]
    },
    onmessage: [Function (anonymous)],
    _nextCallId: [Function (anonymous)],
    _callbacks: Map(0) {},
    _isRemote: false,
    _rawBuffers: true,
    _tracingCount: 0,
    _objectFactories: Map(32) {
      'Android' => [Function: Android],
      'AndroidDevice' => [Function: AndroidDevice],
      'AndroidSocket' => [Function: AndroidSocket],
      'APIRequestContext' => [Function: APIRequestContext],
      'Artifact' => [Function: Artifact],
      'BindingCall' => [Function: BindingCall],
      'Browser' => [Function: Browser],
      'BrowserContext' => [Function: BrowserContext],
      'BrowserType' => [Function: BrowserType],
      'CDPSession' => [Function: CDPSession],
      'Debugger' => [Function: Debugger],
      'Dialog' => [Function: Dialog],
      'Disposable' => [Function: Disposable],
      'Electron' => [Function: Electron],
      'ElectronApplication' => [Function: ElectronApplication],
      'ElementHandle' => [Function: ElementHandle],
      'Frame' => [Function: Frame],
      'JSHandle' => [Function: JSHandle],
      'JsonPipe' => [Function: JsonPipe],
      'LocalUtils' => [Function: LocalUtils],
      'Page' => [Function: Page],
      'Playwright' => [Function: Playwright],
      'Request' => [Function: Request],
      'Response' => [Function: Response],
      'Route' => [Function: Route],
      'Stream' => [Function: Stream],
      'SocksSupport' => [Function: SocksSupport],
      'Tracing' => [Function: Tracing],
      'WebSocket' => [Function: WebSocket],
      'WebSocketRoute' => [Function: WebSocketRoute],
      'Worker' => [Function: Worker],
      'WritableStream' => [Function: WritableStream]
    },
    _instrumentation: {},
    _localUtils: LocalUtils {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Circular *2],
      _type: 'LocalUtils',
      _guid: 'localUtils',
      _parent: [Root],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      devices: [Object]
    },
    _rootObject: Root {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Circular *2],
      _type: 'Root',
      _guid: '',
      _parent: undefined,
      _instrumentation: {},
      _channel: [EventEmitter2],
      _initializer: {}
    },
    headers: [],
    toImpl: [Function (anonymous)]
  },
  _type: 'Page',
  _guid: 'page@70f4276831a893f48bc365fc3c6363c1',
  _parent: <ref *3> _BrowserContext {
    _events: [Object: null prototype] {
      close: [Array],
      page: [Function (anonymous)]
    },
    _eventsCount: 2,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(4) {
      'debugger@cbdc691fdbf05067222e2577ebdf907b' => [Debugger2],
      'request-context@606d3afb98af0b6712495e81d7b3b517' => [APIRequestContext2],
      'tracing@bdfade0ae289abb755285bd0c718fbda' => [Tracing2],
      'page@70f4276831a893f48bc365fc3c6363c1' => [Circular *1]
    },
    _eventToSubscriptionMapping: Map(7) {
      'console' => 'console',
      'dialog' => 'dialog',
      'dialogclosed' => 'dialogClosed',
      'request' => 'request',
      'response' => 'response',
      'requestfinished' => 'requestFinished',
      'requestfailed' => 'requestFailed'
    },
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 0,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'BrowserContext',
    _guid: 'browser-context@a4f57d3bfb8d78b0842db4bca1b7d830',
    _parent: Browser2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Browser',
      _guid: 'browser@ebe85692b5e575314ae8cbee7c8acc1a',
      _parent: [BrowserType2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _contexts: [Set],
      _isConnected: true,
      _closedPromise: [Promise],
      _shouldCloseConnectionOnClose: false,
      _browserType: [BrowserType2],
      _options: [Object],
      _name: 'chromium',
      _browserName: 'chromium',
      _path: undefined,
      _closeReason: undefined
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 15,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *3]
    },
    _initializer: {
      debugger: [EventEmitter2],
      requestContext: [EventEmitter2],
      tracing: [EventEmitter2],
      options: [Object]
    },
    _pages: Set(1) { [Circular *1] },
    _routes: [],
    _webSocketRoutes: [],
    _browser: Browser2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Browser',
      _guid: 'browser@ebe85692b5e575314ae8cbee7c8acc1a',
      _parent: [BrowserType2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _contexts: [Set],
      _isConnected: true,
      _closedPromise: [Promise],
      _shouldCloseConnectionOnClose: false,
      _browserType: [BrowserType2],
      _options: [Object],
      _name: 'chromium',
      _browserName: 'chromium',
      _path: undefined,
      _closeReason: undefined
    },
    _bindings: Map(0) {},
    _timeoutSettings: TimeoutSettings {
      _parent: undefined,
      _defaultTimeout: 0,
      _defaultNavigationTimeout: 0
    },
    _ownerPage: undefined,
    _forReuse: false,
    _closedPromise: Promise { <pending> },
    _options: {
      noDefaultViewport: false,
      viewport: [Object],
      screen: [Object],
      ignoreHTTPSErrors: false,
      javaScriptEnabled: true,
      bypassCSP: false,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.8127.18 Safari/537.36',
      locale: 'en-US',
      offline: false,
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
      colorScheme: 'light',
      reducedMotion: 'no-preference',
      forcedColors: 'none',
      acceptDownloads: 'accept',
      contrast: 'no-preference',
      recordVideo: [Object],
      serviceWorkers: 'allow',
      selectorEngines: [],
      testIdAttributeName: 'data-testid'
    },
    debugger: Debugger2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Debugger',
      _guid: 'debugger@cbdc691fdbf05067222e2577ebdf907b',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _pausedDetails: null
    },
    request: APIRequestContext2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'APIRequestContext',
      _guid: 'request-context@606d3afb98af0b6712495e81d7b3b517',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _request: undefined,
      tracing: [Tracing2],
      _closeReason: undefined,
      _timeoutSettings: [TimeoutSettings]
    },
    tracing: Tracing2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Tracing',
      _guid: 'tracing@bdfade0ae289abb755285bd0c718fbda',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: false,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\HP\\Playwrightliveproject\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: undefined,
      _isTracing: false,
      _harId: undefined,
      _harRecorders: Map(0) {}
    },
    clock: Clock2 { _browserContext: [Circular *3] },
    credentials: Credentials2 { _browserContext: [Circular *3] },
    _serviceWorkers: Set(0) {},
    _closingStatus: 'none',
    _closeReason: undefined,
    _harRouters: [],
    _onRecorderEventSink: undefined
  },
  _instrumentation: {},
  _logger: undefined,
  _channel: EventEmitter2 {
    _events: [Object: null prototype] {
      screencastFrame: [AsyncFunction (anonymous)],
      bindingCall: [Function (anonymous)],
      close: [Function (anonymous)],
      crash: [Function (anonymous)],
      download: [Function (anonymous)],
      fileChooser: [Function (anonymous)],
      frameAttached: [Function (anonymous)],
      frameDetached: [Function (anonymous)],
      locatorHandlerTriggered: [Function (anonymous)],
      route: [Function (anonymous)],
      webSocketRoute: [Function (anonymous)],
      viewportSizeChanged: [Function (anonymous)],
      webSocket: [Function (anonymous)],
      worker: [Function (anonymous)]
    },
    _eventsCount: 14,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    on: [Function: addListener],
    off: [Function: removeListener],
    _object: [Circular *1]
  },
  _initializer: {
    mainFrame: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [_Frame]
    },
    viewportSize: { width: 1280, height: 720 },
    isClosed: false,
    video: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Artifact2]
    }
  },
  _browserContext: <ref *3> _BrowserContext {
    _events: [Object: null prototype] {
      close: [Array],
      page: [Function (anonymous)]
    },
    _eventsCount: 2,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(4) {
      'debugger@cbdc691fdbf05067222e2577ebdf907b' => [Debugger2],
      'request-context@606d3afb98af0b6712495e81d7b3b517' => [APIRequestContext2],
      'tracing@bdfade0ae289abb755285bd0c718fbda' => [Tracing2],
      'page@70f4276831a893f48bc365fc3c6363c1' => [Circular *1]
    },
    _eventToSubscriptionMapping: Map(7) {
      'console' => 'console',
      'dialog' => 'dialog',
      'dialogclosed' => 'dialogClosed',
      'request' => 'request',
      'response' => 'response',
      'requestfinished' => 'requestFinished',
      'requestfailed' => 'requestFailed'
    },
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 0,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'BrowserContext',
    _guid: 'browser-context@a4f57d3bfb8d78b0842db4bca1b7d830',
    _parent: Browser2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Browser',
      _guid: 'browser@ebe85692b5e575314ae8cbee7c8acc1a',
      _parent: [BrowserType2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _contexts: [Set],
      _isConnected: true,
      _closedPromise: [Promise],
      _shouldCloseConnectionOnClose: false,
      _browserType: [BrowserType2],
      _options: [Object],
      _name: 'chromium',
      _browserName: 'chromium',
      _path: undefined,
      _closeReason: undefined
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 15,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *3]
    },
    _initializer: {
      debugger: [EventEmitter2],
      requestContext: [EventEmitter2],
      tracing: [EventEmitter2],
      options: [Object]
    },
    _pages: Set(1) { [Circular *1] },
    _routes: [],
    _webSocketRoutes: [],
    _browser: Browser2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Browser',
      _guid: 'browser@ebe85692b5e575314ae8cbee7c8acc1a',
      _parent: [BrowserType2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _contexts: [Set],
      _isConnected: true,
      _closedPromise: [Promise],
      _shouldCloseConnectionOnClose: false,
      _browserType: [BrowserType2],
      _options: [Object],
      _name: 'chromium',
      _browserName: 'chromium',
      _path: undefined,
      _closeReason: undefined
    },
    _bindings: Map(0) {},
    _timeoutSettings: TimeoutSettings {
      _parent: undefined,
      _defaultTimeout: 0,
      _defaultNavigationTimeout: 0
    },
    _ownerPage: undefined,
    _forReuse: false,
    _closedPromise: Promise { <pending> },
    _options: {
      noDefaultViewport: false,
      viewport: [Object],
      screen: [Object],
      ignoreHTTPSErrors: false,
      javaScriptEnabled: true,
      bypassCSP: false,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.8127.18 Safari/537.36',
      locale: 'en-US',
      offline: false,
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
      colorScheme: 'light',
      reducedMotion: 'no-preference',
      forcedColors: 'none',
      acceptDownloads: 'accept',
      contrast: 'no-preference',
      recordVideo: [Object],
      serviceWorkers: 'allow',
      selectorEngines: [],
      testIdAttributeName: 'data-testid'
    },
    debugger: Debugger2 {
      _events: [Object: null prototype],
      _eventsCount: 1,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Debugger',
      _guid: 'debugger@cbdc691fdbf05067222e2577ebdf907b',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _pausedDetails: null
    },
    request: APIRequestContext2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'APIRequestContext',
      _guid: 'request-context@606d3afb98af0b6712495e81d7b3b517',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _request: undefined,
      tracing: [Tracing2],
      _closeReason: undefined,
      _timeoutSettings: [TimeoutSettings]
    },
    tracing: Tracing2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Tracing',
      _guid: 'tracing@bdfade0ae289abb755285bd0c718fbda',
      _parent: [Circular *3],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: false,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\HP\\Playwrightliveproject\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: undefined,
      _isTracing: false,
      _harId: undefined,
      _harRecorders: Map(0) {}
    },
    clock: Clock2 { _browserContext: [Circular *3] },
    credentials: Credentials2 { _browserContext: [Circular *3] },
    _serviceWorkers: Set(0) {},
    _closingStatus: 'none',
    _closeReason: undefined,
    _harRouters: [],
    _onRecorderEventSink: undefined
  },
  _ownedContext: undefined,
  _apiName: 'Page',
  _mainFrame: <ref *4> _Frame {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(0) {},
    _eventToSubscriptionMapping: Map(0) {},
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 0,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'Frame',
    _guid: 'frame@19e234bf5d9be93d2a0be6732ec2046c',
    _parent: [Circular *1],
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *4]
    },
    _initializer: { url: 'about:blank', name: '', loadStates: [Array] },
    _eventEmitter: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener]
    },
    _loadStates: Set(3) { 'commit', 'domcontentloaded', 'load' },
    _parentFrame: null,
    _url: 'https://www.demoblaze.com/index.html',
    _name: '',
    _detached: false,
    _childFrames: Set(0) {},
    _page: [Circular *1],
    webmcp: WebMCP2 { _frame: [Circular *4] }
  },
  _frames: Set(1) {
    <ref *4> _Frame {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@19e234bf5d9be93d2a0be6732ec2046c',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.demoblaze.com/index.html',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *1],
      webmcp: [WebMCP2]
    }
  },
  _workers: Set(0) {},
  _closed: false,
  _closedOrCrashedScope: LongStandingScope { _terminatePromises: Map(0) {}, _isClosed: false },
  _viewportSize: { width: 1280, height: 720 },
  _routes: [],
  _webSocketRoutes: [],
  coverage: Coverage {
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 14,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *1]
    }
  },
  keyboard: Keyboard2 { _page: [Circular *1] },
  mouse: Mouse2 { _page: [Circular *1] },
  request: <ref *5> APIRequestContext2 {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(1) { 'tracing@4a6fe6d1412158cb39e2db37812f42ee' => [Tracing2] },
    _eventToSubscriptionMapping: Map(0) {},
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 0,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'APIRequestContext',
    _guid: 'request-context@606d3afb98af0b6712495e81d7b3b517',
    _parent: <ref *3> _BrowserContext {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'BrowserContext',
      _guid: 'browser-context@a4f57d3bfb8d78b0842db4bca1b7d830',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _pages: [Set],
      _routes: [],
      _webSocketRoutes: [],
      _browser: [Browser2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _ownerPage: undefined,
      _forReuse: false,
      _closedPromise: [Promise],
      _options: [Object],
      debugger: [Debugger2],
      request: [Circular *5],
      tracing: [Tracing2],
      clock: [Clock2],
      credentials: [Credentials2],
      _serviceWorkers: Set(0) {},
      _closingStatus: 'none',
      _closeReason: undefined,
      _harRouters: [],
      _onRecorderEventSink: undefined
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *5]
    },
    _initializer: { tracing: [EventEmitter2] },
    _request: undefined,
    tracing: Tracing2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Tracing',
      _guid: 'tracing@4a6fe6d1412158cb39e2db37812f42ee',
      _parent: [Circular *5],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: {},
      _includeSources: false,
      _additionalSources: Set(0) {},
      _isLive: false,
      _tracesDir: 'C:\\Users\\HP\\Playwrightliveproject\\test-results\\.playwright-artifacts-0\\traces',
      _stacksId: undefined,
      _isTracing: false,
      _harId: undefined,
      _harRecorders: Map(0) {}
    },
    _closeReason: undefined,
    _timeoutSettings: TimeoutSettings {
      _parent: undefined,
      _defaultTimeout: 0,
      _defaultNavigationTimeout: 0
    }
  },
  touchscreen: Touchscreen2 { _page: [Circular *1] },
  clock: <ref *6> Clock2 {
    _browserContext: <ref *3> _BrowserContext {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'BrowserContext',
      _guid: 'browser-context@a4f57d3bfb8d78b0842db4bca1b7d830',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _pages: [Set],
      _routes: [],
      _webSocketRoutes: [],
      _browser: [Browser2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _ownerPage: undefined,
      _forReuse: false,
      _closedPromise: [Promise],
      _options: [Object],
      debugger: [Debugger2],
      request: [APIRequestContext2],
      tracing: [Tracing2],
      clock: [Circular *6],
      credentials: [Credentials2],
      _serviceWorkers: Set(0) {},
      _closingStatus: 'none',
      _closeReason: undefined,
      _harRouters: [],
      _onRecorderEventSink: undefined
    }
  },
  screencast: Screencast2 {
    _page: [Circular *1],
    _started: false,
    _savePath: undefined,
    _onFrame: null,
    _artifact: undefined
  },
  localStorage: WebStorage { _page: [Circular *1], _kind: 'local' },
  sessionStorage: WebStorage { _page: [Circular *1], _kind: 'session' },
  webmcp: <ref *7> WebMCP2 {
    _frame: <ref *4> _Frame {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Frame',
      _guid: 'frame@19e234bf5d9be93d2a0be6732ec2046c',
      _parent: [Circular *1],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _eventEmitter: [EventEmitter2],
      _loadStates: [Set],
      _parentFrame: null,
      _url: 'https://www.demoblaze.com/index.html',
      _name: '',
      _detached: false,
      _childFrames: Set(0) {},
      _page: [Circular *1],
      webmcp: [Circular *7]
    }
  },
  _bindings: Map(0) {},
  _timeoutSettings: TimeoutSettings {
    _parent: TimeoutSettings {
      _parent: undefined,
      _defaultTimeout: 0,
      _defaultNavigationTimeout: 0
    }
  },
  _video: Video {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    on: [Function: addListener],
    off: [Function: removeListener],
    _isRemote: false,
    _artifact: Artifact2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Artifact',
      _guid: 'artifact@833f0dc44ffda16b775a6e819dbadc61',
      _parent: [Browser2],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object]
    }
  },
  _opener: null,
  _closeReason: undefined,
  _closeWasCalled: false,
  _harRouters: [],
  _locatorHandlers: Map(0) {},
  _evaluateCallbacks: []
}
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - text:             
  - navigation [ref=f2e2]:
    - link "PRODUCT STORE" [ref=f2e3] [cursor=pointer]:
      - /url: index.html
    - list [ref=f2e6]:
      - listitem [ref=f2e7]:
        - link "Home (current)" [ref=f2e8] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=f2e9]: (current)
      - listitem [ref=f2e10]:
        - link "Contact" [ref=f2e11] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f2e12]:
        - link "About us" [ref=f2e13] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f2e14]:
        - link "Cart" [ref=f2e15] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=f2e16]:
        - link "Log in" [ref=f2e17] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=f2e18]:
        - link "Sign up" [ref=f2e19] [cursor=pointer]:
          - /url: "#"
    - generic [ref=f2e21]:
      - list [ref=f2e22]:
        - listitem [ref=f2e23] [cursor=pointer]
        - listitem [ref=f2e24] [cursor=pointer]
        - listitem [ref=f2e25] [cursor=pointer]
      - img "First slide" [ref=f2e28]
      - button "Previous" [ref=f2e29] [cursor=pointer]
      - button "Next" [ref=f2e32] [cursor=pointer]
  - generic [ref=f2e36]:
    - generic [ref=f2e38]:
      - link "CATEGORIES" [ref=f2e39] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=f2e40] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=f2e41] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=f2e42] [cursor=pointer]:
        - /url: "#"
    - generic [ref=f2e43]:
      - generic [ref=f2e44]:
        - generic [ref=f2e46]:
          - link [ref=f2e47] [cursor=pointer]:
            - /url: prod.html?idp_=1
          - generic [ref=f2e48]:
            - heading [level=4] [ref=f2e49]:
              - link "Samsung galaxy s6" [ref=f2e50] [cursor=pointer]:
                - /url: prod.html?idp_=1
            - heading "$360" [level=5] [ref=f2e51]
            - paragraph [ref=f2e52]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
        - generic [ref=f2e54]:
          - link [ref=f2e55] [cursor=pointer]:
            - /url: prod.html?idp_=2
          - generic [ref=f2e56]:
            - heading [level=4] [ref=f2e57]:
              - link "Nokia lumia 1520" [ref=f2e58] [cursor=pointer]:
                - /url: prod.html?idp_=2
            - heading "$820" [level=5] [ref=f2e59]
            - paragraph [ref=f2e60]: The Nokia Lumia 1520 is powered by 2.2GHz quad-core Qualcomm Snapdragon 800 processor and it comes with 2GB of RAM.
        - generic [ref=f2e62]:
          - link [ref=f2e63] [cursor=pointer]:
            - /url: prod.html?idp_=3
          - generic [ref=f2e64]:
            - heading [level=4] [ref=f2e65]:
              - link "Nexus 6" [ref=f2e66] [cursor=pointer]:
                - /url: prod.html?idp_=3
            - heading "$650" [level=5] [ref=f2e67]
            - paragraph [ref=f2e68]: The Motorola Google Nexus 6 is powered by 2.7GHz quad-core Qualcomm Snapdragon 805 processor and it comes with 3GB of RAM.
        - generic [ref=f2e70]:
          - link [ref=f2e71] [cursor=pointer]:
            - /url: prod.html?idp_=4
          - generic [ref=f2e72]:
            - heading [level=4] [ref=f2e73]:
              - link "Samsung galaxy s7" [ref=f2e74] [cursor=pointer]:
                - /url: prod.html?idp_=4
            - heading "$800" [level=5] [ref=f2e75]
            - paragraph [ref=f2e76]: The Samsung Galaxy S7 is powered by 1.6GHz octa-core it comes with 4GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 200GB via a microSD card.
        - generic [ref=f2e78]:
          - link [ref=f2e79] [cursor=pointer]:
            - /url: prod.html?idp_=5
          - generic [ref=f2e80]:
            - heading [level=4] [ref=f2e81]:
              - link "Iphone 6 32gb" [ref=f2e82] [cursor=pointer]:
                - /url: prod.html?idp_=5
            - heading "$790" [level=5] [ref=f2e83]
            - paragraph [ref=f2e84]: It comes with 1GB of RAM. The phone packs 16GB of internal storage cannot be expanded. As far as the cameras are concerned, the Apple iPhone 6 packs a 8-megapixel primary camera on the rear and a 1.2-megapixel front shooter for selfies.
        - generic [ref=f2e86]:
          - link [ref=f2e87] [cursor=pointer]:
            - /url: prod.html?idp_=6
          - generic [ref=f2e88]:
            - heading [level=4] [ref=f2e89]:
              - link "Sony xperia z5" [ref=f2e90] [cursor=pointer]:
                - /url: prod.html?idp_=6
            - heading "$320" [level=5] [ref=f2e91]
            - paragraph [ref=f2e92]: Sony Xperia Z5 Dual smartphone was launched in September 2015. The phone comes with a 5.20-inch touchscreen display with a resolution of 1080 pixels by 1920 pixels at a PPI of 424 pixels per inch.
        - generic [ref=f2e94]:
          - link [ref=f2e95] [cursor=pointer]:
            - /url: prod.html?idp_=7
          - generic [ref=f2e96]:
            - heading [level=4] [ref=f2e97]:
              - link "HTC One M9" [ref=f2e98] [cursor=pointer]:
                - /url: prod.html?idp_=7
            - heading "$700" [level=5] [ref=f2e99]
            - paragraph [ref=f2e100]: The HTC One M9 is powered by 1.5GHz octa-core Qualcomm Snapdragon 810 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 128GB via a microSD card.
        - generic [ref=f2e102]:
          - link [ref=f2e103] [cursor=pointer]:
            - /url: prod.html?idp_=8
          - generic [ref=f2e104]:
            - heading [level=4] [ref=f2e105]:
              - link "Sony vaio i5" [ref=f2e106] [cursor=pointer]:
                - /url: prod.html?idp_=8
            - heading "$790" [level=5] [ref=f2e107]
            - paragraph [ref=f2e108]: Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight.
        - generic [ref=f2e110]:
          - link [ref=f2e111] [cursor=pointer]:
            - /url: prod.html?idp_=9
          - generic [ref=f2e112]:
            - heading [level=4] [ref=f2e113]:
              - link "Sony vaio i7" [ref=f2e114] [cursor=pointer]:
                - /url: prod.html?idp_=9
            - heading "$790" [level=5] [ref=f2e115]
            - paragraph [ref=f2e116]: REVIEW Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight, higher-resolution display, more storage space, and a Blu-ray drive.
      - list [ref=f2e118]:
        - listitem [ref=f2e119]:
          - button "Previous" [ref=f2e120]
        - listitem [ref=f2e121]:
          - button "Next" [ref=f2e122] [cursor=pointer]
  - generic [ref=f2e124]:
    - generic [ref=f2e127]:
      - heading "About Us" [level=4] [ref=f2e128]
      - paragraph [ref=f2e129]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f2e132]:
      - heading "Get in Touch" [level=4] [ref=f2e133]
      - paragraph [ref=f2e134]: "Address: 2390 El Camino Real"
      - paragraph [ref=f2e135]: "Phone: +440 123456"
      - paragraph [ref=f2e136]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f2e140]
  - contentinfo [ref=f2e142]:
    - paragraph [ref=f2e143]: Copyright © Product Store
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | import { Loginpage } from './loginpage'
  3  | import { Productpage } from './productpage'
  4  | 
  5  | export class Productpurchase{
  6  | 
  7  |     constructor(page){
  8  |         this.page = page
  9  |         this.carticon=page.locator('#cartur')
  10 |         this.placeorder=page.locator('//button[@class="btn btn-success"]')
  11 |         this.namefield=page.locator('input[id="name"]')
  12 |         this.countryfield=page.locator('input[id="country"]')
  13 |         this.cityfield=page.locator('input[id="city"]')
  14 |         this.credticardfield=page.locator('input[id="card"]')
  15 |         this.yearfield=page.locator('input[id="year"]')
  16 |         this.monthfield=page.locator('input[id="month"]')
  17 |         this.purchasebutton=page.locator('//button[text()="Purchase"]')
  18 |         this.monitorsbutton=page.locator('//a[text()="Monitors"]')
  19 |         this.selectmonitor=page.locator('//a[text()="Apple monitor 24"]')
  20 |         this.logout=page.locator('#logout2')
  21 |     }
  22 | 
  23 | 
  24 | 
  25 | async clickcart(){
  26 |     await this.carticon.click()
  27 | }
  28 | 
  29 | async clickplaceorder(){
  30 |     await this.placeorder.click()
  31 | }
  32 | 
  33 | async fillnamefield(name){
  34 |    await this.namefield.fill(name)
  35 | }
  36 | async fillcountryfield(country){
  37 |     await this.countryfield.fill(country)
  38 | }
  39 | 
  40 | async fillcity(city){
  41 |     await this.cityfield.fill(city)
  42 | }
  43 | 
  44 | async fillcreditcard(creditcard){
  45 |     await this.credticardfield.fill(creditcard)
  46 | }
  47 | 
  48 | async fillmonth(month){
  49 |     await this.monthfield.fill(month)
  50 | }
  51 | 
  52 | async fillyear(year){
  53 |     await this.yearfield.fill(year)
  54 | }
  55 | 
  56 | async productpurchasealert(){
  57 |      this.page.on('dialog',async dialog=>{
  58 |     expect(dialog.message()).toBe('Thank you for your purchase!')
  59 |     await dialog.accept()
  60 |   })
  61 | }
  62 | 
  63 | async clickpurchsebutton(){
  64 |     await this.purchasebutton.click()
  65 | }
  66 | 
  67 | async clickmonitor(){
  68 |     await this.monitorsbutton.click()
  69 | }
  70 | 
  71 | async clickselectedmonitor(){
  72 |     await this.selectmonitor.click()
  73 | }
  74 | 
  75 | async productpurchasedata(name,country,city,creditcard,month,year){
  76 |        await this.namefield.fill(name)
  77 |        await this.countryfield.fill(country)
  78 |        await this.cityfield.fill(city)
  79 |        await this.credticardfield.fill(creditcard)
  80 |        await this.monthfield.fill(month)
  81 |        await this.yearfield.fill(year)
  82 | }
  83 | 
  84 | 
  85 | async clicklogout(){
  86 |     await this.logout.click()
  87 | }
  88 | 
  89 | async asserstionmethod(){
> 90 |     await expect(this.page).toHaveText('Log in')
     |                             ^ Error: toHaveText can be only used with Locator object, was called with _Page <ref *1> _Page {
  91 |   }
  92 | }
```