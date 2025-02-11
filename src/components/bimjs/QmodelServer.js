var QmodelOption = function() {
 this.API_URL = 'http://qmodel.e4.luyouxia.net:42400/qmapi/api';
    this.FILE_SERVE_URL = 'http://qmodel.e4.luyouxia.net:42400/qmfile/resourceHandle/file/downloadByPath';
    this.FILE_SERVE_URL_UP = 'http://qmodel.e4.luyouxia.net:42400/qmfile/resourceHandle/ng/upload?path=';
    this.FILE_SERVE_URL2 = 'http://qmodel.e4.luyouxia.net:42400/file';
    this.DemoUser = '20191205';
    this.DemoPwd = '20191205';
    this.DefaultToken = null;
}

var QmodelOption1 = function() {
    this.API_URL = 'http://localhost:4566/api';
    this.FILE_SERVE_URL = 'http://localhost:9107/resourceHandle/file/downloadByPath';
    this.FILE_SERVE_URL_UP = 'http://localhost:9107/resourceHandle/ng/upload?path=';
    this.FILE_SERVE_URL2 = 'http://localhost:4567/file';
    this.DemoUser = '20191205';
    this.DemoPwd = '20191205';
}

export { QmodelOption }