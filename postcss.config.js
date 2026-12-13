module.exports = {
  plugins: {
    // ベンダープレフィックス自動追加（対象ブラウザは package.json の browserslist）
    autoprefixer: {},
    // CSS圧縮最適化（既定のプリセット。/*! */ のコメントも削除する）
    cssnano: {
      options: {
        discardComments: { removeAll: true }
      }
    }
  }
};
